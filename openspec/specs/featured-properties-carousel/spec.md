# featured-properties-carousel Specification

## Purpose
TBD - created by archiving change landing-hero-experience. Update Purpose after archive.
## Requirements
### Requirement: Featured properties display in grid with responsive columns
The system SHALL display featured properties in a responsive grid layout: 3 columns on desktop, 2 on tablet, and 1 on mobile.

#### Scenario: Featured properties grid on desktop
- **WHEN** the page loads on a viewport width of 1024px or greater
- **THEN** properties are displayed in a 3-column grid layout with consistent card sizes

#### Scenario: Featured properties grid on mobile
- **WHEN** the page loads on a viewport width of 640px or less
- **THEN** properties stack in a single column for readability

#### Scenario: Property card content
- **WHEN** featured properties load successfully from the API
- **THEN** each card displays: property image, title, price (in blue #003366), square meters, dormitory count, and tags (e.g., "Pool", "Garage", "New")

### Requirement: Image zoom effect on hover
The system SHALL apply a subtle zoom animation to property images on desktop hover.

#### Scenario: User hovers over property image
- **WHEN** user hovers over a property card image on desktop
- **THEN** the image smoothly zooms (scale 1.05) over 300ms without affecting card layout

#### Scenario: No zoom effect on mobile
- **WHEN** page is viewed on mobile device (touch-enabled)
- **THEN** zoom effect is disabled to prevent unexpected behavior on touch interactions

### Requirement: Skeleton screen loading state
The system SHALL display skeleton screens while featured property data is being fetched.

#### Scenario: Skeleton screens during load
- **WHEN** the page initializes and the featured properties API call is in progress
- **THEN** placeholder skeleton cards (shimmer animation) appear in the grid layout matching the responsive column count

#### Scenario: Skeleton screens disappear on data load
- **WHEN** the API call completes and data is received
- **THEN** skeleton screens are replaced with actual property cards without flashing or layout shift

### Requirement: Featured properties API error handling
The system SHALL gracefully handle API failures and display a fallback message.

#### Scenario: API error or timeout
- **WHEN** the featured properties API call fails or times out
- **THEN** the section displays a message "No hay propiedades destacadas en este momento" with an optional retry button

#### Scenario: Empty API response
- **WHEN** the API returns an empty list
- **THEN** the same fallback message displays as if API failed

### Requirement: "Ver Más" button navigation
The system SHALL provide a link to the full property details page.

#### Scenario: User clicks "Ver Más" button
- **WHEN** user clicks the "Ver Más" button on a property card
- **THEN** system navigates to `/property/{propertyId}` with the property details page loaded

