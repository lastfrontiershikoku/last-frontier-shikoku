# THE LAST FRONTIER SHIKOKU

A responsive travel-media website for discovering Tokushima, Kagawa, Ehime and Kochi.
Built with Next.js App Router, React, TypeScript and CSS.

## Features

- Responsive homepage for desktop and mobile
- Four-prefecture discovery sections
- Place directory with category and keyword filtering
- Reusable place detail pages
- Trip-planning landing page (planner functionality is a future integration)
- Sample editorial data stored in `data/places.ts`
- GitHub Actions build check on pushes and pull requests to `main`

## Requirements

- Node.js 20 LTS recommended
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Project structure

```text
app/
  layout.tsx              # Root layout and metadata
  page.tsx                # Homepage
  globals.css             # Global styles and responsive layouts
  places/
    page.tsx              # Place directory
    [slug]/page.tsx       # Place detail page
  plan/page.tsx           # Trip-planning landing page
components/
  SiteHeader.tsx          # Shared site navigation
  PlaceCard.tsx           # Reusable place card
data/
  places.ts               # Sample place data
.github/workflows/
  ci.yml                  # Automated build check
```

## Add or edit places

Edit `data/places.ts`. Each place should have a unique slug. The detail route is generated from that slug at `/places/[slug]`.

Before publishing, verify all editorial facts such as addresses, prices, opening hours, transport details and booking links. Replace sample images and placeholder content with licensed, original or otherwise authorized material.

## GitHub setup

Create an empty repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Initial website implementation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub username and repository name.

## Deployment

The project can be deployed to Vercel by importing the GitHub repository. Use the default Next.js build settings. Every push to the connected branch can trigger a new deployment.

## Current limitations

This repository is a front-end starter, not a complete production CMS. The language switcher is currently a visual placeholder; full Japanese, English, Korean, Chinese, Thai and Spanish localization is not connected. The trip planner is a placeholder and does not yet generate itineraries. A CMS/database, map provider, analytics, privacy/legal pages and tested external booking links should be added before public launch.
