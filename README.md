# Ecommerce Blog Platform

A full-stack ecommerce and blog storefront built with Next.js App Router.

## Features

- Product listing and detail pages
- Shopping cart with add/remove actions
- Blog section with categories and post pages
- Search and live suggestions
- User dashboard and authentication UI pages
- API routes for cart and comments interactions
- Static site generation with modern Next.js conventions

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

- `src/app/` — main application pages and routes
- `src/components/` — reusable UI components
- `src/lib/` — shared logic, data fetching, mock data, and cart store
- `src/types/` — TypeScript type definitions

## Available Commands

- `npm run dev` — start the development server
- `npm run build` — build the production app
- `npm run start` — start the production server after build
- `npm run lint` — run ESLint checks

## Notes

This project is configured for Next.js with TypeScript and uses the App Router conventions under `src/app`. It is intended as a modern ecommerce blog proof-of-concept.
