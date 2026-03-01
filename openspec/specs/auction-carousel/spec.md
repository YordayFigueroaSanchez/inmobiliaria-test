# auction-carousel Specification

## Purpose
TBD - created by archiving change landing-hero-experience. Update Purpose after archive.
## Requirements
### Requirement: Auction carousel with dynamic status badges
The system SHALL display upcoming auctions in a carousel with dynamic status badges indicating "Today", "Coming Soon", or "In Progress".

#### Scenario: Auction carousel displays on load
- **WHEN** the landing page loads and auction data is fetched successfully
- **THEN** a carousel displays 3-5 upcoming auction cards visible at once on desktop

#### Scenario: Status badge shows current state
- **WHEN** an auction card displays based on its scheduled date and time
- **THEN** a badge shows the appropriate status:
  - "HOY" if the auction is scheduled for today
  - "PRÓXIMAMENTE" if scheduled within 7 days
  - "EN CURSO" if the auction is currently ongoing (start time <= now <= end time)

#### Scenario: Auction card displays key details
- **WHEN** an auction card renders
- **THEN** it displays: auction date, start time, location (department/city), property type/count, and link to full auction details

#### Scenario: User navigates carousel on desktop
- **WHEN** user clicks left/right navigation arrows on the carousel
- **THEN** the viewport slides to show the next/previous set of auction cards with smooth animation

#### Scenario: Carousel navigation on mobile
- **WHEN** the page loads on mobile (max-width 640px)
- **THEN** carousel shows 1 card per viewport with horizontal scroll capability

### Requirement: Auction carousel error handling
The system SHALL gracefully handle API failures for auction data.

#### Scenario: Auction API fails
- **WHEN** the auction carousel API call fails or times out
- **THEN** the carousel section displays a message "No hay remates próximos" with graceful fallback styling

#### Scenario: Empty auction list
- **WHEN** the API returns an empty list (no upcoming auctions)
- **THEN** the carousel displays the same fallback message as API failure

### Requirement: Auction card accessibility
The system SHALL ensure auction cards are accessible via keyboard navigation.

#### Scenario: Keyboard navigation of carousel
- **WHEN** user navigates the carousel using Tab key
- **THEN** focus visibly moves through all interactive elements (cards, nav buttons) in a logical order

#### Scenario: Screen reader announces auction details
- **WHEN** a screen reader user focuses on an auction card
- **THEN** it announces: operation type, location, date, status badge, and "click for details"

### Requirement: Auction teaser links to full auction page
The system SHALL provide navigation to detailed auction information.

#### Scenario: User clicks auction card
- **WHEN** user clicks on an auction card or the card's action link
- **THEN** system navigates to `/auctions/{auctionId}` displaying full auction details (legal info, dates, property photos)

