# THE LAST FRONTIER SHIKOKU

A responsive travel and culture media site for discovering Tokushima, Kagawa, Ehime and Kochi.
Built with Next.js App Router, React, TypeScript and CSS.

## Features

- The Onsen Encyclopedia at /onsen, with searchable prefecture/type/usage filters and 57 Shikoku onsen destinations and facilities at /onsen/[slug]

- Four-prefecture destination discovery and spot directory
- Food & Restaurants directory at /food
- Search by prefecture, food family, local specialty, restaurant name, area and tags
- Individual restaurant information pages at /food/[slug]
- Existing Yamadaya editorial guide at /food/yamadaya
- Local browser favorites and a menu budget estimator where verified menu prices are available
- Official photo credits and image-use notes at /photo-credits
- Responsive homepage, field guide, onsen and trip-planning sections
- GitHub Actions production-build validation

## Food directory data

All restaurant records live in data/restaurants.ts. Each record separates:
- prefecture and area
- restaurant cuisine/category and broader food family
- signature dishes
- address, phone, hours, closing days, parking, seats, reservations and access
- official website, official store-information page and menu/social links
- photo source and attribution notes
- last information-check date
- editorial review status

The directory includes 13 restaurants / food spots across all four prefectures:
- Tokushima: Awa-no-Irodori Bizan, Ikkou Akitamachi, Toritotai Naruto
- Kagawa: Udon Honjin Yamada-ya, Ikkaku Marugame, Honkaku Teuchi Moriya Takamatsu Symbol Tower
- Ehime: Taiya, Kadoya Honten, Goshiki, Hozumitei
- Kochi: Myojinmaru Hirome Market, Tosa Ryori Tsukasa Kochi Honten, Katsuo-bune / Tosa Tataki Dojo

Restaurant information is compiled from official store pages and municipal or official tourism listings. Hours, holidays, menus and reservation conditions can change. Recheck each source before visiting.

## Editorial standards

A listing with `FIELD REVIEW PENDING` has not yet received a first-hand editorial visit. It must not be presented as a taste, service or wait-time review and does not receive a numerical score. First-hand notes and official facts must stay clearly distinguished.

Missing prices are not estimated. The meal-budget calculator appears only when menu items with listed prices have been confirmed.

## Photography and image rights

Official Shikoku tourism-library images are used only within each provider's stated conditions. Not every restaurant has a photo: where the photo-use permission for an actual store image has not been confirmed, the image remains unpublished and the directory displays a photo-pending treatment. A prefectural dish or scenery image is explicitly described as a regional reference, not as an image of a specific restaurant.

See /photo-credits for sources and provider conditions. Some providers require post-publication URL or deliverable reporting. The Kochi Tourism Convention Association's Shimanto River and Katsuo Tataki assets require prior permission for each use and are not embedded until permission is granted.

## Run locally

    npm install
    npm run dev

## Production build

    npm run build
    npm run start

## Deployment

The project is deployed on Vercel from the GitHub main branch. Pull requests generate Vercel previews and run the GitHub Actions production build.

## Current limitations

This remains a front-end editorial directory rather than a live booking platform or CMS. It does not claim real-time availability. The favorites list is stored locally in each visitor's browser. Japanese/English and additional language localization, a centralized CMS/database, verified map/booking integrations and ongoing business-information rechecks remain future work.
