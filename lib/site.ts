const FALLBACK_SITE_URL = "https://last-frontier-shikoku.vercel.app";

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const candidate = (configured || FALLBACK_SITE_URL).replace(/\/+$/, "");
  try {
    return new URL(candidate).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "THE LAST FRONTIER SHIKOKU";

export function absoluteUrl(path = "/") {
  return new URL(path.startsWith("/") ? path : "/" + path, SITE_URL).toString();
}
