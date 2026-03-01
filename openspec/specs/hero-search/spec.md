# hero-search Specification

## Purpose
TBD - created by archiving change landing-hero-experience. Update Purpose after archive.
## Requirements
### Requirement: Hero search form with operation type selection
The system SHALL display a floating search form in the hero section allowing users to select an operation type (Sale/Rent/Auction) and optionally filter by location (Department).

#### Scenario: User selects operation type
- **WHEN** user clicks on a category button (Venta, Alquiler, Remate) in the hero search form
- **THEN** the button highlights in institutional blue (#003366) and the form state updates via Angular Signal

#### Scenario: User enters location filter
- **WHEN** user enters or selects a department (Montevideo, Maldonado, Canelones, etc.)
- **THEN** the input field updates in real-time and displays matching suggestions

#### Scenario: User submits search
- **WHEN** user presses Enter or clicks the "Buscar" button after selecting operation type and optionally location
- **THEN** system redirects to the property search results page with query parameters (`?operation=SALE&location=Montevideo`)

#### Scenario: Search form responsive layout
- **WHEN** the page loads on viewport widths of 375px (mobile), 768px (tablet), or 1024px+ (desktop)
- **THEN** the search form adapts: appears full-width on mobile, centered with constraints on tablet, and proportionally sized on desktop

### Requirement: Micro-interactions on hero search elements
The system SHALL provide subtle hover and focus states on search form elements to give visual feedback.

#### Scenario: Button hover effect
- **WHEN** user hovers over a category button
- **THEN** the button element elevates slightly (shadow increase) and shows a smooth color transition

#### Scenario: Input focus state
- **WHEN** user focuses on the location input field (click or tab)
- **THEN** the input border highlights in institutional blue and focus ring appears for accessibility

### Requirement: Hero background with image and overlay
The system SHALL display a high-quality background image with a darkened overlay to ensure text legibility and visual hierarchy.

#### Scenario: Hero background loads
- **WHEN** the landing page initializes
- **THEN** a featured property image (or remate location image) loads with a semi-transparent dark overlay (opacity 0.4-0.5)

#### Scenario: Hero background loads on mobile
- **WHEN** the page loads on mobile device (max-width 640px)
- **THEN** a lower-resolution version of the background image loads to optimize data usage and performance

