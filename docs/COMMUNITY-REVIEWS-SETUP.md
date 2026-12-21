# Community reviews — setup

The review UI and API are integrated with the Next.js site. Persistent submission and photo display require a Supabase project and the Vercel environment variables below.

## 1. Create the Supabase tables and private photo bucket

In the Supabase project, open **SQL Editor**, create a new query, paste the complete migration from \`supabase/migrations/20261221_community_reviews.sql\`, and run it.

The migration creates:
- \`community_reviews\` — review text, visit context, theme-specific ratings and moderation status.
- \`community_review_photos\` — up to 20 photo references per review.
- \`community_review_rate_limits\` — salted IP hashes for short-lived abuse prevention.
- The private \`community-review-photos\` Storage bucket.

No public table or Storage policy is granted. The website's server routes use the service-role key; that key must never be placed in client-side code.

## 2. Add Vercel environment variables

Add these variables for Production, Preview and Development as appropriate:

- \`SUPABASE_URL\` — the Supabase project URL.
- \`SUPABASE_SERVICE_ROLE_KEY\` — the project's service-role (secret) key. Never use the publishable/anon key here.
- \`REVIEW_RATE_LIMIT_SALT\` — a long random secret used to hash network identifiers for rate limiting.

Redeploy after saving the environment variables. Do not commit real values to GitHub.

## 3. Review moderation

New submissions are saved with \`status = 'pending'\` and are not visible publicly until approved. Review the text and photos in Supabase Table Editor before changing the status to \`approved\`.

Approve one review:
\`\`\`sql
update public.community_reviews
set status = 'approved'
where id = 'REVIEW-UUID';
\`\`\`

Reject one review:
\`\`\`sql
update public.community_reviews
set status = 'rejected'
where id = 'REVIEW-UUID';
\`\`\`

A review's photos appear only after the review itself is approved.

## 4. Upload and content rules

- Maximum 20 photos per review.
- Browser converts JPEG/PNG/WebP to WebP, scales the longest edge to 2,000px, and strips image metadata such as embedded GPS coordinates.
- Each compressed photo is limited to 2 MB.
- Text is rendered as plain text, not HTML.
- Reviews are limited to three submissions per hashed network fingerprint in 24 hours; photo uploads have a separate daily cap.
- Reviews are held for manual moderation before publication.

The hash is used only to apply rate limits; the raw IP address is not written to the review tables. Update the privacy policy if the retention or rate-limit design changes.
