# THE LAST FRONTIER SHIKOKU

A responsive travel-media website for discovering Tokushima, Kagawa, Ehime and Kochi.
Built with Next.js App Router, React, TypeScript and CSS.

## Features

- Responsive homepage for desktop and mobile
- Four-prefecture discovery sections
- Place directory with category and keyword filtering
- Restaurant directory at /food
- Restaurant feature article at /food/yamadaya
- Restaurant filters by prefecture, cuisine and keyword
- Meal budget estimator and local-storage favorites
- Place detail pages and trip-planning landing page
- Editorial status and information-check date shown on restaurant articles
- Sample editorial data stored in data/places.ts and data/restaurants.ts
- GitHub Actions build check on pushes and pull requests to main

## Requirements

- Node.js 20 LTS recommended
- npm

## Run locally

    npm install
    npm run dev

Open http://localhost:3000.

## Production build

    npm run build
    npm run start

## Project structure

    app/
      layout.tsx
      page.tsx
      globals.css
      food/page.tsx
      food/yamadaya/page.tsx
      places/page.tsx
      places/[slug]/page.tsx
      plan/page.tsx
    components/
      SiteHeader.tsx
      PlaceCard.tsx
      RestaurantCard.tsx
      FoodDirectory.tsx
      RestaurantTools.tsx
    data/
      places.ts
      restaurants.ts
    .github/workflows/
      ci.yml

## Add or edit restaurant data

Edit data/restaurants.ts. Restaurant directory cards and the individual restaurant page use the shared data source. Before publishing, verify all editorial facts such as prices, opening hours, reservation rules, transport details and booking links.

The Yamadaya article currently displays an editorial field-review-pending notice. It must not be presented as a first-hand review until an editor has visited and recorded the meal, service, wait time and accessibility.

## Deployment

The project can be deployed to Vercel by connecting this GitHub repository. The default Next.js build settings are sufficient. Every push to the connected production branch can trigger a new deployment.

## Editorial and image policy

Replace illustrative Unsplash images with original, licensed or otherwise authorized photographs before presenting them as photographs of a specific venue. Clearly distinguish official information, independently verified facts and first-hand editorial observations.

The restaurant budget calculator and favorite control work in the browser. Favorites are stored locally in the visitor's browser and are not synced across devices or accounts.

## Current limitations

This repository is a front-end starter, not a complete production CMS. Full Japanese, English, Korean, Chinese, Thai and Spanish localization is not connected. The trip planner does not yet generate routes. A CMS/database, tested map and booking integrations, analytics, privacy/legal pages and a workflow for regularly rechecking business information should be added before public launch.
