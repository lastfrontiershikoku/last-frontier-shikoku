# THE LAST FRONTIER SHIKOKU

A responsive travel-media website for discovering Tokushima, Kagawa, Ehime and Kochi.
Built with Next.js App Router, React, TypeScript and CSS.

## Features

- Responsive homepage for desktop and mobile
- Four-prefecture discovery sections
- Place directory with category and keyword filtering
- Restaurant directory at /food
- Restaurant feature article at /food/yamadaya
- Photo credits and image-use notes at /photo-credits
- Official Shikoku tourism-library photography with source attribution
- Restaurant filters by prefecture, cuisine and keyword
- Meal budget estimator and local-storage favorites
- Place detail pages and trip-planning landing page
- Editorial status and information-check date shown on restaurant articles
- GitHub Actions build check on pushes and pull requests to main

## Official photo sources and usage reporting

Photos are sourced from official tourism and regional photo libraries. Their conditions vary by provider:

- Tokushima / Awa Navi: free use for tourism-promotion purposes that contribute to Tokushima tourism. Follow the gallery use rules and send the published page URL or other publication evidence to the contact listed by Awa Navi after publication.
- Kagawa / My-Kagawa: provided to promote Kagawa tourism. Do not sell or redistribute image files, use them to advertise paid products, or edit them in ways that materially damage the subject. Credit the Kagawa Tourism Association where possible.
- Ehime / Iyokannet: the selected items are marked as application-not-required, but use is limited to promoting Ehime tourism. Send a copy of the published work to the Ehime Local Promotion Association.
- Kochi / Tosa Reihoku: selected regional imagery is provided for PR of Tosa Reihoku. Do not sell, transfer, repurpose or redistribute the image, and do not distort its original meaning.
- Kochi / Shimanto River and Katsuo Tataki: the Kochi Tourism Convention Association's photo library requires a separate application for each use. Those photos remain unpublished pending permission.

Review full provider terms linked from /photo-credits before changing photo placement, republishing or reusing images outside this website. This repository does not grant third-party photo rights.

## Editorial and image policy

The image shown on the Yamadaya article is an official Kagawa Tourism Association image of Sanuki udon, not a photograph of Yamadaya or its specific dishes. The garden image in that article is Ritsurin Garden, not Yamadaya's own property. The Kochi prefecture image represents Tosa Reihoku / Yoshino River and is not described as the Shimanto River.

Replace regional reference photos with location-specific approved images when permissions become available. Never describe illustrative or regional reference photographs as first-hand venue photographs.

## Add or edit restaurant data

Edit data/restaurants.ts. Restaurant directory cards and the individual restaurant page use the shared data source. Before publishing, verify prices, opening hours, reservation rules, transport details and booking links.

The Yamadaya article currently displays an editorial field-review-pending notice. It must not be presented as a first-hand review until an editor has visited and recorded the meal, service, wait time and accessibility.

## Run locally

    npm install
    npm run dev

## Production build

    npm run build
    npm run start

## Current limitations

This repository is a front-end starter, not a complete production CMS. Full Japanese, English, Korean, Chinese, Thai and Spanish localization is not connected. The trip planner does not yet generate routes. A CMS/database, tested map and booking integrations, analytics, privacy/legal pages and a workflow for regularly rechecking business information should be added before public launch.
