-- Community reviews for THE LAST FRONTIER SHIKOKU
-- Run once in the Supabase SQL Editor. Photos remain in a private bucket;
-- only server routes using the service-role key can upload or create signed URLs.

create extension if not exists pgcrypto;

create table if not exists public.community_reviews (
  id uuid primary key default gen_random_uuid(),
  spot_type text not null check (spot_type in ('restaurant','cafe','onsen','place','temple','artfest','island')),
  spot_slug text not null,
  spot_name text not null,
  area text not null default '',
  display_name text not null check (char_length(display_name) between 1 and 24),
  title text not null check (char_length(title) between 1 and 80),
  body text not null check (char_length(body) between 30 and 2400),
  visit_month text not null check (visit_month ~ '^[0-9]{4}-(0[1-9]|1[0-2])$'),
  travel_style text not null default '',
  stay_length text not null default '',
  budget_band text not null default '',
  ratings jsonb not null default '{}'::jsonb,
  overall_score numeric(3,2) not null check (overall_score >= 1 and overall_score <= 5),
  recommended boolean not null default true,
  tip text,
  caution text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  submission_id uuid not null,
  created_at timestamptz not null default now()
);

create index if not exists community_reviews_public_lookup
  on public.community_reviews (spot_type, spot_slug, status, created_at desc);

create table if not exists public.community_review_photos (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.community_reviews(id) on delete cascade,
  storage_path text not null unique,
  tag text not null default '',
  caption text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists community_review_photos_review_order
  on public.community_review_photos(review_id, sort_order);

-- Store only a salted hash of the IP address, never the raw address.
create table if not exists public.community_review_rate_limits (
  fingerprint text primary key,
  window_started_at timestamptz not null default now(),
  submission_count integer not null default 0
);

alter table public.community_reviews enable row level security;
alter table public.community_review_photos enable row level security;
alter table public.community_review_rate_limits enable row level security;

revoke all on public.community_reviews from anon, authenticated;
revoke all on public.community_review_photos from anon, authenticated;
revoke all on public.community_review_rate_limits from anon, authenticated;

-- A visitor may submit at most three reviews per hashed network fingerprint in 24 hours.
create or replace function public.consume_community_review_rate_limit(p_fingerprint text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  current_count integer;
begin
  insert into public.community_review_rate_limits(fingerprint, window_started_at, submission_count)
  values (p_fingerprint, now(), 1)
  on conflict (fingerprint) do update
    set submission_count = case
          when public.community_review_rate_limits.window_started_at < now() - interval '24 hours' then 1
          else public.community_review_rate_limits.submission_count + 1
        end,
        window_started_at = case
          when public.community_review_rate_limits.window_started_at < now() - interval '24 hours' then now()
          else public.community_review_rate_limits.window_started_at
        end
  returning submission_count into current_count;
  delete from public.community_review_rate_limits where window_started_at < now() - interval '24 hours';
  return current_count <= 3;
end;
$$;
revoke all on function public.consume_community_review_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_community_review_rate_limit(text) to service_role;

-- A visitor may upload up to 100 photos per hashed network fingerprint in 24 hours.
create or replace function public.consume_community_photo_upload_rate_limit(p_fingerprint text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  current_count integer;
begin
  insert into public.community_review_rate_limits(fingerprint, window_started_at, submission_count)
  values ('photo:' || p_fingerprint, now(), 1)
  on conflict (fingerprint) do update
    set submission_count = case
          when public.community_review_rate_limits.window_started_at < now() - interval '24 hours' then 1
          else public.community_review_rate_limits.submission_count + 1
        end,
        window_started_at = case
          when public.community_review_rate_limits.window_started_at < now() - interval '24 hours' then now()
          else public.community_review_rate_limits.window_started_at
        end
  returning submission_count into current_count;
  delete from public.community_review_rate_limits where window_started_at < now() - interval '24 hours';
  return current_count <= 100;
end;
$$;
revoke all on function public.consume_community_photo_upload_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_community_photo_upload_rate_limit(text) to service_role;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('community-review-photos', 'community-review-photos', false, 2097152, array['image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = 2097152,
  allowed_mime_types = array['image/webp'];

-- Deliberately do not add public table or Storage policies:
-- submissions, reads and private photo signing go through server-side API routes.
-- The service-role key must never be exposed to the browser.
