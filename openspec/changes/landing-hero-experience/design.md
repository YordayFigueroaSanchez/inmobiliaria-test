## Context

The application is built with Angular (Standalone components) using Signals for state management, and styled with Tailwind CSS. The landing page currently has a basic structure but lacks visual hierarchy and interactive elements needed to guide users toward property search and auctions. The design system uses Oficina Ramírez institutional blue (#003366), neutral grays, and clean typography. Users access the site from both desktop and mobile contexts, requiring a mobile-first approach with careful consideration of image loading and interaction performance.

## Goals / Non-Goals

**Goals:**
- Implement a high-impact hero section with background image, overlay, and glassmorphic search form.
- Create interactive micro-interactions (button hover effects, smooth zoom on images).
- Use Angular Signals to manage search form state and carousel navigation.
- Implement skeleton screens during data loading.
- Support both desktop (3-column grid) and mobile (1-column) layouts.
- Ensure accessibility (WCAG) with proper ARIA labels and keyboard navigation.

**Non-Goals:**
- Backend API changes (assume existing endpoints).
- Full page SEO optimization (covered separately).
- Animation library integration (CSS-only animations).
- Internationalization beyond Spanish.

## Decisions

- **State Management**: Use Angular Signals (`signal()`, `computed()`) to manage search form input and carousel navigation state. This avoids RxJS subscription complexity and integrates with Angular's change detection.
  - Alternative: RxJS Observables would add unnecessary overhead for simple state.
- **Image Optimization**: Use Angular `<img>` with `loading="lazy"` and srcset attributes; optimize images to max 800KB each. For hero background, use the `background-image` CSS property with a placeholder gradient during load.
  - Alternative: Use `<picture>` element, but CSS background is simpler for the overlay pattern.
- **Loading States**: Implement skeleton screens using Tailwind utility classes (animate-pulse) for featured properties and auction carousel during data fetch.
  - Alternative: Spinner, but skeleton screens provide better perceived performance.
- **Glassmorphism**: Define a custom Tailwind utility class for the search form: `backdrop-blur-md` with `bg-white/30` and `border border-white/20`. Color palette: blue #003366 for text, white text on overlay.
- **Carousel Implementation**: Use Angular's `@for` control flow with Signals for carousel state (current index). No external carousel library to minimize dependencies.

## Risks / Trade-offs

- [Risk] Large hero background image (2MB+) impacting load time → Mitigation: Optimize and compress to ~300KB, use WebP format with fallbacks, lazy-load below hero section.
- [Risk] Glassmorphism not supported in older browsers (IE, old Safari) → Mitigation: Provide solid background fallback via CSS @supports.
- [Risk] Animations causing jank on mobile devices → Mitigation: Respect `prefers-reduced-motion` media query, test on actual mobile hardware.
- [Trade-off] No external carousel library means custom handling of touch gestures. Acceptable trade-off for reduced bundle size.

## Migration Plan

1. Create new Angular components: `HeroSection`, `SearchForm`, `FeaturedPropertiesCarousel`, `AuctionCarousel` in `src/app/components/hero/`.
2. Add Tailwind utility classes for glassmorphism and animations to `tailwind.config.ts`.
3. Integrate components into the homepage template.
4. Test responsive layout at 375px (mobile), 768px (tablet), 1024px (desktop).
5. Deploy behind a feature flag if necessary; roll back by removing components from homepage template.

## Open Questions

- Should the hero background image be fetched from a CDN or embedded in the build? (Recommend CDN with caching headers.)
- Is there a preferred animation library, or should we stick with CSS animations?
- Should the featured properties carousel auto-play, or require user interaction?
