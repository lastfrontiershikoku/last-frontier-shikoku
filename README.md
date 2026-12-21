# THE LAST FRONTIER SHIKOKU

A responsive travel and culture media site for discovering Tokushima, Kagawa, Ehime and Kochi.
Built with Next.js App Router, React, TypeScript and CSS.

## Public launch and search indexing

- Production URL: https://last-frontier-shikoku.vercel.app/
- Search-engine sitemap: /sitemap.xml
- Crawler instructions: /robots.txt
- Editorial and privacy pages: /about, /contact, /privacy-policy
- Open Graph sharing image: generated at /opengraph-image

The production URL is used as the canonical site origin by default. When a custom domain is connected in Vercel, set the Vercel environment variable `NEXT_PUBLIC_SITE_URL` to the preferred canonical origin, for example `https://www.example.com`, for Production. Redeploy after changing the variable. Keep one canonical domain and configure the other domain variant to redirect to it.

### Google Search Console checklist

1. Open Google Search Console and add a URL-prefix property for the current production URL: `https://last-frontier-shikoku.vercel.app/`.
2. Select the HTML tag verification method. Copy only the verification token from the `content` value Google displays.
3. In Vercel, open the project Settings → Environment Variables. Add `GOOGLE_SITE_VERIFICATION` with that token for the Production environment, then redeploy the latest main deployment.
4. Return to Search Console and select Verify. The site outputs Google's token as a verification meta tag in the document head when this environment variable is set.
5. Submit `https://last-frontier-shikoku.vercel.app/sitemap.xml` in the verified property's Sitemaps report.
6. Inspect the homepage and representative regional, food, onsen and feature URLs; request indexing when appropriate. Review Page indexing and Sitemaps reports over time. Submission does not guarantee immediate indexing.

If a custom domain is connected later, use a Domain property for the registered root domain and verify it with Google's DNS TXT record at the domain's DNS provider. Update `NEXT_PUBLIC_SITE_URL` to that canonical domain, redeploy, and submit the sitemap again under the new property. Do not commit verification tokens or DNS credentials to the repository.

## Features

- Four-prefecture destination discovery and spot directory
- Food & Restaurants directory at /food
- Search by prefecture, food family, local specialty, restaurant name, area and tags
- Individual restaurant information pages at /food/[slug]
- The Onsen Encyclopedia at /onsen, with searchable prefecture/type/usage filters and Shikoku onsen destinations
- Regional guides for all 95 municipalities
- Thematic field guides across Shikoku
- Japanese, English and Korean routes
- Photo credits and image-use notes at /photo-credits
- GitHub Actions production-build validation

## Editorial standards

Official information and first-hand editorial experience are kept distinct. A listing marked `FIELD REVIEW PENDING` has not yet received a first-hand editorial visit and must not be presented as a taste, service or wait-time review. Missing prices are not estimated.

Official tourism-library images are used only within each provider's stated conditions. Photo credits and usage notes are published at /photo-credits.

## Privacy notes

The restaurant-favourites feature stores saved listing identifiers in browser localStorage. The current codebase does not include Google Analytics or advertising tags. Restaurant pages may embed Instagram posts and Google Maps; those third-party services have their own privacy policies. See /privacy-policy.

## Run locally

    npm install
    npm run dev

## Production build

    npm run build
    npm run start

## Deployment

The project is deployed on Vercel from the GitHub main branch. Pull requests generate Vercel previews and run the GitHub Actions production build.
