## Why

The current landing page lacks visual impact and clear user guidance. Users need an intuitive entry point to discover properties (sale/rent) and auctions quickly, with a modern aesthetic that conveys trust and professionalism. Enhanced hero experience with glassmorphic design, micro-interactions, and a prominent search component will improve first-impression conversion and reduce time-to-action.

## What Changes

- Replace static hero banner with high-quality background image and dynamic overlay.
- Introduce floating search form component with glassmorphism styling and micro-interactions on category buttons.
- Add featured properties grid with skeleton loaders, smooth zoom effects on images, and prominent pricing.
- Implement auction carousel with dynamic status badges (Today, Coming Soon, In Progress) and key auction details.
- Ensure mobile-first responsive layout and accessibility standards.

## Capabilities

### New Capabilities
- `hero-search`: A floating search form allowing users to filter by operation type (Sale/Rent/Auction) and location with instant feedback.
- `featured-properties-carousel`: Grid system displaying featured properties with images, pricing, and tags; includes skeleton loaders during data fetch.
- `auction-carousel`: Carousel component showcasing upcoming auctions with dynamic status badges, date/time, and location highlights.

### Modified Capabilities

## Impact

- Frontend Angular components (Standalone, Signals for state management).
- Tailwind CSS for styling and responsive breakpoints.
- Image optimization and lazy loading.
- New TypeScript interfaces (HeroSearch, FeaturedProperty, AuctionCard).
- API integration points for featured listings and auction data.
- Header/footer component integration.
