# RailwayX — Google Stitch Master Design Prompt

## 1. Project Overview

Design a complete, modern, professional railway ticket booking web application named **RailwayX**.

RailwayX is an independent educational railway ticket booking platform inspired by passenger needs in Bangladesh.

The application aims to provide a simple and reliable digital experience for:

- Searching trains.
- Viewing train schedules.
- Checking seat availability.
- Selecting seats.
- Reserving seats temporarily.
- Completing simulated payments.
- Managing bookings.
- Accessing e-tickets.
- Managing railway information through an admin dashboard.

RailwayX is not an official Bangladesh Railway service.

All train schedules, fares, and payment operations are demonstration data and must be clearly identified as such.

## 2. Design Objective

Create a cohesive, production-quality UI/UX design system and a collection of connected application screens.

The design should feel like a modern travel technology platform rather than a traditional government website.

Prioritize:

- Professional appearance.
- Trustworthy visual identity.
- Simple user journeys.
- Clear information hierarchy.
- Easy navigation.
- Responsive layouts.
- Accessible interactions.
- Consistent reusable components.

Avoid clutter, unnecessary decoration, excessive gradients, and overly complex interfaces.

## 3. Target Users

### Passenger

A passenger wants to:

- Search for trains quickly.
- Compare train schedules and fares.
- Understand available seats.
- Select preferred seats.
- Complete a booking.
- Access tickets and booking history.

### Administrator

An administrator wants to:

- Manage railway information.
- Maintain trains and schedules.
- Manage stations and fares.
- Monitor bookings.
- Review important platform information.

Passenger and administrator experiences must have separate navigation structures and permission-aware interfaces.

## 4. Brand Identity

**Brand Name:** RailwayX

**Brand Personality:**

- Modern.
- Reliable.
- Professional.
- Approachable.
- Efficient.

Create an original visual identity for RailwayX.

Use a clean railway-inspired brand mark or simple abstract train/track symbol. Do not copy an existing railway company logo.

## 5. Visual Design System

### Color Palette

Use the following suggested colors consistently:

| Purpose | Color | Hex |
|---|---|---|
| Primary | Deep Navy | #142B4A |
| Primary Hover | Dark Navy | #0F2139 |
| Secondary | Railway Blue | #2563EB |
| Accent | Emerald Green | #16A34A |
| Background | Soft Gray | #F8FAFC |
| Surface | White | #FFFFFF |
| Main Text | Dark Slate | #0F172A |
| Secondary Text | Slate Gray | #64748B |
| Border | Light Gray | #E2E8F0 |
| Error | Red | #DC2626 |
| Warning | Amber | #D97706 |
| Success | Green | #16A34A |

Maintain strong contrast and consistent semantic color usage.

### Typography

Use Inter or Geist Sans.

Typography hierarchy:

- Page titles: 28–36px, bold.
- Section titles: 20–24px, semibold.
- Card titles: 16–20px, semibold.
- Body text: 14–16px.
- Supporting text: 12–14px.

### Layout

- Use a consistent content container.
- Use balanced whitespace.
- Apply a consistent spacing scale.
- Use subtle borders and shadows.
- Prefer 8–12px border radius for common components.
- Maintain clear alignment and visual hierarchy.

## 6. Main Application Screens

Design the following six connected screens.

### Screen 01 — Landing Page

Create an attractive and professional landing page.

Required sections:

1. Navigation bar.
2. RailwayX brand identity.
3. Hero section with a clear headline.
4. Train search form.
5. Main platform benefits.
6. How it works section.
7. Supporting information.
8. Footer.

The train search form must be prominent.

Search form fields:

- From station.
- To station.
- Journey date.
- Search trains button.

Include a station-switch interaction between source and destination.

Use a suitable railway or travel-themed visual in the hero section without overwhelming the search form.

### Screen 02 — Train Search Results

Design a train search results page.

Include:

- Search summary.
- Source and destination.
- Journey date.
- Search modification action.
- Train result cards.
- Train name and number.
- Departure and arrival times.
- Journey duration.
- Available seat information.
- Applicable starting fare.
- Select seats action.

Use a clean card layout that makes comparing multiple trains easy.

Optional filtering and sorting controls may be included if they do not overcrowd the page.

Clearly identify schedules and fares as demo information.

### Screen 03 — Seat Selection

Design an intuitive railway seat selection interface.

Include:

- Selected train information.
- Journey summary.
- Coach selection.
- Seat layout.
- Seat status legend.
- Selected seat summary.
- Total fare.
- Continue button.

Seat states:

| State | Appearance |
|---|---|
| Available | Light neutral |
| Selected | Primary blue |
| Held | Amber |
| Booked | Gray and disabled |
| Unavailable | Disabled |

Make the seat layout understandable and visually organized.

The user should immediately understand which seats can be selected.

Do not make booked or unavailable seats interactive.

### Screen 04 — Booking and Checkout

Design a clear booking checkout experience.

Include:

- Journey summary.
- Passenger information form.
- Selected coach and seats.
- Fare breakdown.
- Simulated payment method.
- Booking confirmation action.

Passenger information fields should be structured and readable.

Display a clear notice:

"RailwayX uses simulated payments for demonstration purposes. No real financial transaction will occur."

Make the total amount visually clear.

### Screen 05 — Passenger Dashboard

Create a professional passenger dashboard.

Include:

- Sidebar navigation.
- Welcome section.
- Dashboard overview.
- Upcoming journeys.
- Recent bookings.
- Booking status indicators.
- Quick train search.
- Profile access.

Sidebar navigation:

- Overview.
- Search Trains.
- My Bookings.
- My Tickets.
- Profile.
- Logout.

Use clean cards and structured information.

Avoid unnecessary charts or excessive statistics.

### Screen 06 — Admin Dashboard

Create a professional admin dashboard with a distinct administrative interface.

Include:

- Admin sidebar.
- Dashboard header.
- Summary statistics.
- Recent booking activity.
- Railway data management shortcuts.

Sidebar navigation:

- Overview.
- Stations.
- Trains.
- Routes.
- Schedules.
- Coaches and Seats.
- Fares.
- Bookings.
- Logout.

Use structured tables for management screens.

Include clear actions such as:

- Add.
- Edit.
- View.
- Deactivate.

Destructive actions must have confirmation dialogs.

The admin interface should prioritize clarity, productivity, and data management.

## 7. Reusable Component System

Design reusable UI components that can be shared across screens.

Required components:

- Navbar.
- Footer.
- Sidebar.
- Buttons.
- Input fields.
- Select fields.
- Date picker.
- Search form.
- Train card.
- Seat selector.
- Booking summary card.
- Status badge.
- Data table.
- Dialog.
- Confirmation dialog.
- Pagination.
- Toast notification.
- Loading skeleton.
- Empty state.
- Error state.

Use consistent component styles and interaction patterns.

## 8. Responsive Design

Create responsive layouts for:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Responsive requirements:

- Mobile-friendly navigation.
- Adaptable search forms.
- Stacked content cards on smaller screens.
- Readable tables with appropriate mobile behavior.
- Touch-friendly seat selection.
- Properly spaced buttons and inputs.
- No horizontal overflow.

Desktop should provide a spacious and structured experience.

Mobile should prioritize essential booking actions and easy navigation.

## 9. Interaction and UI States

Consider the following states throughout the application:

### Loading State

Use skeletons or clear loading indicators.

### Empty State

Explain when no trains, bookings, or records are available.

### Error State

Provide useful and understandable error messages.

### Success State

Show clear confirmation after successful actions.

### Disabled State

Make unavailable actions visually distinguishable.

### Form Validation

Show clear field-level validation feedback.

Use subtle animations and transitions only when they improve usability.

## 10. Accessibility Requirements

- Maintain readable color contrast.
- Use clear labels.
- Provide visible focus states.
- Support keyboard navigation.
- Use meaningful icons.
- Avoid communicating status through color alone.
- Ensure interactive elements are easy to identify.

## 11. Technical Implementation Compatibility

The generated design will later be implemented using:

- Next.js.
- TypeScript.
- Tailwind CSS.
- ShadCN UI.

Design with reusable components and realistic implementation constraints.

Avoid visual patterns that require unnecessary complexity.

Keep business-critical logic out of the UI design.

The backend will remain responsible for:

- Authentication.
- Authorization.
- Fare calculation.
- Seat availability.
- Reservation validation.
- Booking confirmation.
- Payment verification.

## 12. Screen Consistency

All six screens must belong to one coherent application.

Maintain:

- Consistent navigation.
- Consistent typography.
- Consistent color palette.
- Consistent buttons.
- Consistent form elements.
- Consistent cards.
- Consistent spacing.
- Consistent status indicators.

Use shared design tokens and reusable component patterns.

Do not make each screen look like a separate product.

## 13. Expected Design Deliverables

Generate the following connected UI screens:

1. RailwayX Landing Page.
2. Train Search Results.
3. Seat Selection.
4. Booking and Checkout.
5. Passenger Dashboard.
6. Admin Dashboard.

Also establish a consistent reusable visual design system.

Prioritize high-fidelity, realistic, implementation-ready web interface designs.

**Final Design Direction:** RailwayX should look and feel like a modern, trustworthy, professional railway ticket booking platform with a clean travel-tech aesthetic, clear passenger journeys, and a well-organized administrative experience.