---
name: railwayx-ui-ux-design
description: Design and implement consistent, modern, accessible, and responsive user interfaces for the RailwayX railway ticket booking application using Next.js, TypeScript, Tailwind CSS, and ShadCN UI.
---

# RailwayX UI/UX Design Skill

## 1. Purpose

This skill defines the design philosophy, visual identity, user experience standards, component guidelines, and implementation rules for the RailwayX application.

AI coding agents must follow these guidelines whenever designing, implementing, modifying, or reviewing RailwayX user interfaces.

The primary goal is to maintain a consistent, professional, accessible, and user-friendly railway booking experience across the entire application.

## 2. Project Context

RailwayX is an independent educational railway ticket booking application inspired by passenger needs in Bangladesh.

The application supports two primary user roles:

- Passenger
- Administrator

### Passenger Features

- User registration and login.
- Train search.
- Journey and schedule information.
- Seat availability and selection.
- Temporary seat reservation.
- Booking and simulated payment.
- Booking confirmation.
- E-ticket access.
- Booking history.
- Eligible booking cancellation.

### Administrator Features

- Admin authentication.
- Dashboard overview.
- Station management.
- Train management.
- Route management.
- Schedule management.
- Coach and seat management.
- Fare management.
- Booking monitoring.

RailwayX must never be presented as an official Bangladesh Railway service.

All demo schedules, fares, and payment operations must be clearly identified as educational demonstration data.

## 3. Design Philosophy

The overall interface should communicate:

- Trust
- Simplicity
- Reliability
- Clarity
- Efficiency
- Modernity

### Core Principles

1. User-first design.
2. Clear visual hierarchy.
3. Consistent spacing and typography.
4. Minimal unnecessary decoration.
5. Predictable navigation.
6. Clear feedback after user actions.
7. Responsive layouts.
8. Accessibility-first implementation.
9. Reusable UI components.
10. Consistency across all pages.

Avoid cluttered layouts, excessive animations, unnecessary gradients, and inconsistent visual styles.

## 4. Brand Identity

### Brand Name

RailwayX

### Brand Personality

RailwayX should feel like a modern digital transportation platform.

The visual identity should be professional, approachable, and trustworthy.

### Suggested Visual Direction

- Modern travel technology aesthetic.
- Clean layouts.
- Strong typography.
- Carefully structured content.
- Subtle borders and shadows.
- Clear primary actions.
- Consistent iconography.

Do not imitate another railway booking website pixel by pixel.

Create an original and recognizable RailwayX identity.

## 5. Color System

Use a consistent color system across passenger and admin interfaces.

### Suggested Primary Palette

| Purpose | Color | Hex |
|---|---|---|
| Primary | Deep Navy | `#142B4A` |
| Primary Hover | Dark Navy | `#0F2139` |
| Secondary | Railway Blue | `#2563EB` |
| Accent | Emerald Green | `#16A34A` |
| Background | Soft Gray | `#F8FAFC` |
| Surface | White | `#FFFFFF` |
| Main Text | Dark Slate | `#0F172A` |
| Secondary Text | Slate Gray | `#64748B` |
| Border | Light Gray | `#E2E8F0` |
| Error | Red | `#DC2626` |
| Warning | Amber | `#D97706` |
| Success | Green | `#16A34A` |

### Color Usage Rules

- Use Deep Navy for primary brand elements and navigation.
- Use Railway Blue for primary interactive actions.
- Use Emerald Green for successful states.
- Use Red only for destructive or error states.
- Use Amber for warnings and pending states.
- Maintain sufficient text contrast.
- Avoid introducing unrelated colors without a design reason.

The suggested palette may be refined during visual design, but it must remain consistent throughout the application.

## 6. Typography

Use a clean, modern, highly readable typography system.

### Recommended Font

Inter

Alternative: Geist Sans.

### Typography Hierarchy

| Element | Recommended Style |
|---|---|
| Page Heading | 28–36px, Bold |
| Section Heading | 20–24px, Semibold |
| Card Heading | 16–20px, Semibold |
| Body Text | 14–16px, Regular |
| Supporting Text | 12–14px, Regular |
| Button Text | 14–16px, Medium |

### Typography Rules

- Maintain consistent font weights.
- Avoid excessive font-size variations.
- Use readable line heights.
- Keep paragraphs concise.
- Use tabular numbers for prices, dates, and important numerical information where appropriate.

## 7. Layout and Spacing System

Use a consistent spacing scale.

| Token | Value |
|---|---|
| xs | 4px |
| sm | 8px |
| md | 12px |
| lg | 16px |
| xl | 24px |
| 2xl | 32px |
| 3xl | 48px |
| 4xl | 64px |

### Layout Guidelines

- Use a consistent content container.
- Maintain balanced horizontal and vertical spacing.
- Use responsive grid layouts.
- Avoid unnecessary full-width content on large screens.
- Maintain consistent card padding.
- Use predictable alignment.
- Keep forms visually organized.

### Border Radius

Use a consistent radius system:

- Small elements: 6px.
- Inputs and buttons: 8px.
- Cards: 12px.
- Larger sections: 16px.

Avoid excessive rounded elements.

## 8. Navigation Design

### Public Navigation

The public navigation should provide access to:

- Home
- Search Trains
- About
- Login
- Register

Authenticated passengers should see appropriate account navigation.

### Passenger Navigation

The passenger dashboard should provide access to:

- Overview
- Search Trains
- My Bookings
- My Tickets
- Profile
- Logout

### Admin Navigation

The admin dashboard should provide access to:

- Overview
- Stations
- Trains
- Routes
- Schedules
- Coaches and Seats
- Fares
- Bookings
- Logout

### Navigation Rules

- Keep navigation labels clear.
- Highlight the current active page.
- Avoid unnecessary nested navigation.
- Maintain consistent navigation patterns.
- Do not expose admin navigation to passengers.

## 9. Core UI Components

Use reusable components wherever practical.

### Required Components

- Navbar
- Footer
- Sidebar
- PageHeader
- Button
- Input
- Select
- FormField
- Card
- Badge
- Dialog
- AlertDialog
- DropdownMenu
- Table
- Pagination
- Skeleton
- EmptyState
- ErrorState
- LoadingState
- Toast or notification component

Prefer ShadCN UI components when appropriate.

Do not create custom versions of existing components without a clear reason.

## 10. Passenger Experience Guidelines

### 10.1 Landing Page

The landing page should communicate the purpose of RailwayX immediately.

Include:

- Clear navigation.
- Hero section.
- Train search form.
- Main value propositions.
- How the booking process works.
- Supporting information.
- Footer.

The train search form should be prominent and easy to use.

### 10.2 Train Search Results

Display relevant information clearly:

- Train name and number.
- Source station.
- Destination station.
- Departure time.
- Arrival time.
- Journey duration.
- Available seats.
- Applicable fare.
- View details or select seats action.

Provide useful filtering and sorting only where supported by the MVP requirements.

### 10.3 Seat Selection

Seat selection must be intuitive and visually understandable.

Use consistent seat states:

| State | Suggested Appearance |
|---|---|
| Available | Neutral or light surface |
| Selected | Primary blue |
| Held | Amber |
| Booked | Gray or disabled |
| Unavailable | Disabled |

Additional requirements:

- Display coach information.
- Show a clear seat legend.
- Display selected seat count.
- Show fare calculation.
- Provide clear reservation feedback.
- Prevent interaction with unavailable seats.

Never rely on visual state alone to establish actual seat availability. The backend remains authoritative.

### 10.4 Booking and Checkout

The checkout page should include:

- Journey summary.
- Passenger information.
- Selected seats.
- Fare breakdown.
- Payment method.
- Final confirmation action.

Make the simulated payment nature clear.

Avoid misleading real-payment or refund claims.

### 10.5 Booking Confirmation and E-Ticket

Show:

- Booking reference.
- Passenger information.
- Train details.
- Journey date.
- Source and destination.
- Coach and seat numbers.
- Total fare.
- Booking status.

The ticket should be clean, readable, and easy to access.

### 10.6 Passenger Dashboard

Prioritize:

- Upcoming journeys.
- Recent bookings.
- Booking status.
- Ticket access.
- Quick train search.
- Profile information.

Avoid unnecessary dashboard charts in the MVP.

## 11. Administrator Experience Guidelines

The admin interface should prioritize clarity, productivity, and safe data management.

### Dashboard

Display useful information such as:

- Total trains.
- Total stations.
- Upcoming schedules.
- Total bookings.
- Recent booking activity.

Only show statistics that can be accurately calculated from available data.

### Data Management

Use structured tables and forms for:

- Stations.
- Trains.
- Routes.
- Schedules.
- Coaches.
- Seats.
- Fares.

### Admin Interaction Rules

- Confirm destructive actions.
- Display validation errors clearly.
- Provide success feedback.
- Support loading states.
- Avoid unnecessary page navigation.
- Keep data tables readable and manageable.

## 12. Responsive Design

Every page must work across:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Responsive Guidelines

- Use mobile-first CSS where practical.
- Use responsive Tailwind breakpoints.
- Prevent horizontal overflow.
- Stack complex layouts on smaller screens.
- Make buttons and interactive elements touch-friendly.
- Keep navigation usable on mobile.
- Maintain readable forms and tables.
- Use mobile-friendly seat selection layouts.

Never assume that a desktop layout will automatically work on mobile.

## 13. Accessibility Standards

Follow practical accessibility guidelines.

- Use semantic HTML elements.
- Provide labels for form controls.
- Maintain sufficient color contrast.
- Support keyboard navigation.
- Show visible focus states.
- Provide accessible error messages.
- Do not communicate status through color alone.
- Use appropriate ARIA attributes when necessary.
- Ensure interactive elements have meaningful labels.

## 14. Interaction and Feedback States

Every interactive component must have appropriate states.

### Loading

Use skeletons or loading indicators for data retrieval.

### Empty

Explain why no content is available and provide a relevant next action.

### Error

Display clear and actionable error messages.

### Success

Provide clear confirmation after successful actions.

### Disabled

Disable actions that cannot currently be performed.

### Validation

Show field-level validation messages where appropriate.

Never leave the user uncertain about whether an action succeeded.

## 15. Animation and Motion

Use subtle animations only when they improve usability.

Acceptable examples:

- Small hover transitions.
- Dropdown transitions.
- Dialog transitions.
- Loading indicators.
- Subtle page transitions.

Avoid:

- Excessive animation.
- Distracting background effects.
- Unnecessary parallax.
- Slow interactions.
- Animations that interfere with accessibility.

Respect reduced-motion preferences.

## 16. Technical Implementation Guidelines

The approved frontend stack is:

- Next.js
- TypeScript
- Tailwind CSS
- ShadCN UI

### Implementation Rules

- Use reusable React components.
- Follow the existing Next.js routing structure.
- Prefer Server Components when client-side interaction is unnecessary.
- Use Client Components only when required.
- Keep component responsibilities focused.
- Use TypeScript interfaces and types.
- Avoid unnecessary `any`.
- Use existing ShadCN components.
- Keep business logic out of presentation components.
- Integrate with documented backend APIs.
- Handle API loading, success, and error states.
- Do not hardcode dynamic railway data in production-facing application logic.

### Styling Rules

- Use Tailwind CSS utility classes consistently.
- Reuse design tokens.
- Avoid excessive arbitrary values.
- Maintain consistent spacing and color usage.
- Avoid duplicated styling patterns.
- Follow the existing theme configuration.

## 17. Design Consistency Rules

Before implementing a new page:

1. Review existing pages.
2. Identify reusable components.
3. Follow the established color system.
4. Follow the typography hierarchy.
5. Maintain consistent spacing.
6. Reuse existing interaction patterns.
7. Verify responsive behavior.
8. Check accessibility.
9. Verify loading, empty, and error states.

Do not introduce a completely different visual style on individual pages.

## 18. Design Quality Checklist

Before considering a UI task complete, verify:

- [ ] The design follows RailwayX brand identity.
- [ ] The approved technology stack is respected.
- [ ] Existing design tokens are reused.
- [ ] Typography is consistent.
- [ ] Spacing and alignment are consistent.
- [ ] Components are reusable where practical.
- [ ] Passenger and admin interfaces are clearly separated.
- [ ] Responsive behavior is verified.
- [ ] Forms have proper validation.
- [ ] Loading states are implemented.
- [ ] Empty states are implemented.
- [ ] Error states are implemented.
- [ ] Success feedback is provided.
- [ ] Accessibility has been considered.
- [ ] No unauthorized business logic is implemented in the UI.
- [ ] Backend remains the authority for booking and seat availability.

## 19. Final Instructions for AI Agents

Whenever working on RailwayX UI/UX:

1. Read this skill before starting design-related tasks.
2. Review relevant project documentation.
3. Inspect existing components before creating new ones.
4. Preserve the approved design direction.
5. Use the approved technology stack.
6. Prioritize usability over decoration.
7. Maintain responsive and accessible interfaces.
8. Do not invent unsupported application functionality.
9. Do not modify business rules through UI implementation.
10. Report incomplete states and design limitations honestly.

**The final objective is to make RailwayX feel like a cohesive, trustworthy, and production-quality railway booking platform while keeping the implementation appropriate for an MVP.**