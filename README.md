# SOLE

SOLE is a React, Vite, and JavaScript starter for a premium sneaker and running
shoe storefront. The repository currently contains the reusable project
structure, route placeholders, and starter context providers; storefront pages
have not yet been designed.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist`
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Project structure

```text
src/
  assets/images/       Storefront image assets
  components/
    common/             Shared navigation and footer
    home/               Home page sections and visual primitives
    products/           Product cards, grids, and filters
    cart/               Cart item and summary
  context/              Cart, wishlist, and theme state
  data/                 Product and category data
  hooks/                Reusable hooks
  pages/                Route-level page placeholders
  styles/               Global styles, variables, and animations
  utils/                Shared utilities
```
