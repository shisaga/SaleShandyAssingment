# Sale Shandy

Sale Shandy is a frontend ecommerce assignment built with React, TypeScript, Vite, Tailwind CSS, React Router, and Zustand. It includes a landing page, product listing page with filters, product details page, cart flow, wishlist, mock authentication, and a simple checkout experience.

## What I Built

- A responsive ecommerce storefront with multiple routes
- Product browsing with category, sorting, and search query support
- Product details with image gallery, color/size selection, and related products
- Cart drawer and cart page with quantity updates and order summary
- Wishlist flow
- Mock auth flow for sign in and sign up
- Persisted client-side state for cart, wishlist, auth, and orders

## Tech Stack

- `React` for the UI
- `TypeScript` for type safety
- `Vite` for development and build tooling
- `Tailwind CSS` for styling
- `React Router DOM` for client-side routing
- `Zustand` for global state management
- `Lucide React` for icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Note: this project uses `npm run dev` as the local start command instead of `npm start`.

## Project Structure

```text
src/
  components/   reusable UI components
  data/         mock product data
  pages/        route-level pages
  store/        Zustand stores
  types/        shared TypeScript types
  utils/        formatting helpers
```

## Key Decisions

### React + Vite

I used React with Vite because it gives a fast development workflow, simple setup, and a clean structure for a frontend-only assignment.

### TypeScript

I used TypeScript to keep the product, cart, user, order, and toast data models explicit. It also helps reduce bugs while refactoring components and stores.

### Zustand for State Management

I chose Zustand because the app has shared state across multiple pages and components, but the logic is still small enough that Redux would feel heavy. Zustand kept the stores simple and readable.

State is split by concern:

- `cartStore`
- `wishlistStore`
- `authStore`
- `orderStore`
- `uiStore`

I also used Zustand `persist` middleware where it made sense so state survives page refreshes.

### React Router

I used React Router to support:

- route-based navigation
- dynamic product detail pages
- filter/search state in the URL through query parameters

### Tailwind CSS

I used Tailwind for rapid UI development and consistency. I also kept a small shared styling layer in `src/index.css` for reusable tokens and common UI patterns like buttons, badges, and inputs.

## What I Would Improve With More Time

- Connect the app to a real backend API instead of static mock data
- Replace mock authentication with a real auth flow
- Add automated tests for stores, routing, and critical user flows
- Add loading, error, and empty states for API-driven scenarios
- Improve accessibility further with deeper keyboard and screen-reader testing
- Add stronger form validation for auth and checkout
- Add product pagination or virtualization if the catalog grows

## Notes

- Product data is currently static and stored locally in the repo
- Authentication is mocked for assignment purposes
- Orders are stored client-side using persisted state

## Verification

The project builds and lints successfully with:

```bash
npm run build
npm run lint
```
