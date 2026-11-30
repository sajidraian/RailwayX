# RailwayX
## Feasibility Study & Risk Analysis

**Document ID:** RX-FRA-001  
**Version:** 1.0 (Draft)  
**Project:** RailwayX – Railway Ticket Booking Application  
**Project Stage:** Stage 04  
**Status:** Pending Project Owner Review

---

# 1. Executive Summary

RailwayX is an independent educational fullstack railway ticket booking application inspired by passenger services in Bangladesh.

The project will use realistic demo railway data, simulated payments, and an MVP-first development strategy.

Based on the selected technology stack and project scope, RailwayX is considered technically and operationally feasible as an educational MVP.

The most important engineering risks involve concurrent seat reservation, booking consistency, authentication, authorization, and scope management.

**Overall recommendation: GO — proceed with MVP development after completing the design and planning stages.**

# 2. Technical Feasibility

## 2.1 Selected Technology Assessment

| Technology | Responsibility | Feasibility |
|---|---|---|
| Next.js | Frontend application | High |
| TypeScript | Type safety | High |
| Tailwind CSS | Styling | High |
| ShadCN UI | UI components | High |
| Node.js | Backend runtime | High |
| Express.js | REST API | High |
| MongoDB | Database | High |
| Git & GitHub | Version control | High |

All selected technologies are suitable for building a modular fullstack MVP.

## 2.2 Architecture Feasibility

The application will use a separate frontend and backend architecture.

The frontend will handle:
- User interface
- Navigation
- Form validation
- Train search presentation
- Seat selection interface
- Booking and ticket views

The backend will handle:
- Authentication and authorization
- Train search logic
- Fare calculations
- Seat availability validation
- Temporary reservations
- Booking creation
- Payment simulation
- Administrative operations

MongoDB will store application data, including users, stations, trains, routes, schedules, seats, bookings, and payment records.

## 2.3 Critical Technical Challenge

**Concurrent Seat Booking**

Consider this situation:

- Passenger A selects Seat A1.
- Passenger B selects Seat A1 at almost the same time.
- Both attempt to complete their bookings.

The application must not confirm the same seat for both passengers.

Recommended engineering approach:

1. Validate seat availability on the backend.
2. Create a temporary reservation with an expiry time.
3. Prevent other passengers from reserving that seat during the hold.
4. Validate the reservation before confirming payment.
5. Confirm the booking and seat state safely.
6. Release the seat when payment fails or the reservation expires.

The implementation must use appropriate MongoDB atomic operations, indexes, and transaction strategies where supported by the selected deployment environment.

**Important:** Frontend seat availability is informational only. The backend is the authority for every reservation and confirmation.

# 3. Operational Feasibility

RailwayX will support two primary user groups.

| User | Operational Responsibilities |
|---|---|
| Passenger | Register, search trains, select seats, book tickets, view bookings |
| Administrator | Manage stations, trains, routes, schedules, fares, and bookings |

The passenger workflow should remain simple:

1. Search for a journey.
2. Select a train.
3. Choose a class and seat.
4. Review booking information.
5. Complete simulated payment.
6. Receive booking confirmation.
7. View the e-ticket.

Administrators will maintain the demo railway data through a protected dashboard.

**Assessment:** Operationally feasible for an MVP with a limited dataset and clearly defined user permissions.

# 4. Economic Feasibility

## 4.1 Expected Development Costs

The project will initially use open-source technologies and free development tools wherever practical.

Potential cost areas:

- Domain registration, if required.
- Frontend hosting.
- Backend hosting.
- MongoDB hosting.
- Optional monitoring and logging services.

## 4.2 Cost Control Strategy

- Begin with free development tools.
- Use local MongoDB during initial development if appropriate.
- Use free hosting tiers where suitable.
- Avoid real payment gateway expenses.
- Avoid unnecessary paid services.
- Upgrade infrastructure only when the application requires it.

Actual hosting limits, pricing, and availability must be checked before deployment.

**Assessment:** The educational MVP can be developed with a low-cost approach. A precise budget will depend on the selected hosting providers and deployment requirements.

# 5. Schedule Feasibility

The project should be developed incrementally rather than attempting to build every feature at once.

## Recommended Development Milestones

| Milestone | Deliverable |
|---|---|
| M1 | Project setup and development standards |
| M2 | Database design and backend foundation |
| M3 | Authentication and authorization |
| M4 | Admin railway data management |
| M5 | Train search and journey information |
| M6 | Seat selection and reservation |
| M7 | Booking and simulated payment |
| M8 | E-ticket and booking management |
| M9 | Testing, bug fixing, and security review |
| M10 | Deployment and documentation |

Each milestone should be reviewed before moving to the next.

No fixed completion date is assumed at this stage.

**Assessment:** Feasible if the MVP scope is maintained and milestones are completed sequentially.

# 6. Risk Analysis

Risk levels are preliminary qualitative assessments.

| ID | Risk | Probability | Impact |
|---|---|---|---|
| R-01 | Duplicate seat confirmation | Medium | Critical |
| R-02 | Payment and booking state inconsistency | Medium | High |
| R-03 | Unauthorized admin access | Medium | Critical |
| R-04 | Expired reservations not released | Medium | High |
| R-05 | Incorrect fare calculation | Medium | High |
| R-06 | Invalid or inconsistent demo data | Medium | Medium |
| R-07 | Excessive feature expansion | High | High |
| R-08 | Deployment or database configuration issues | Medium | Medium |
| R-09 | Inadequate testing | Medium | High |
| R-10 | Confusing demo information with live railway data | Low | High |

# 7. Risk Mitigation Plan

## R-01: Duplicate Seat Confirmation

Mitigation:
- Backend-controlled seat reservation.
- Atomic database operations.
- Appropriate unique constraints or indexes.
- Concurrency testing.
- Revalidation before booking confirmation.

## R-02: Payment and Booking Inconsistency

Mitigation:
- Clearly defined booking and payment states.
- Controlled state transitions.
- Idempotent payment simulation handling.
- Tests for failed, repeated, and successful payment requests.

## R-03: Unauthorized Admin Access

Mitigation:
- Server-side role verification.
- Protected admin APIs.
- Secure password storage.
- Authentication and authorization tests.

## R-04: Expired Reservations

Mitigation:
- Store reservation expiry timestamps.
- Validate expiry during booking operations.
- Implement a reliable cleanup or release mechanism.
- Test expired reservation scenarios.

## R-05: Incorrect Fare Calculation

Mitigation:
- Calculate fares on the backend.
- Maintain fare data centrally.
- Validate all booking totals before confirmation.

## R-06: Inconsistent Demo Data

Mitigation:
- Use validated station and route relationships.
- Maintain realistic demo schedules.
- Prevent invalid administrative data.
- Create a documented seed dataset.

## R-07: Scope Expansion

Mitigation:
- Follow the approved SRS.
- Keep future enhancements outside MVP.
- Add new requirements through an explicit change-review process.

## R-08: Deployment Problems

Mitigation:
- Maintain separate environment configurations.
- Use environment variables.
- Test deployment before final release.
- Document setup and recovery procedures.

## R-09: Inadequate Testing

Mitigation:
- Write tests for critical business logic.
- Test authorization boundaries.
- Test simultaneous seat reservation.
- Test payment and booking state transitions.

## R-10: Demo Data Confusion

Mitigation:
- Display an unofficial demo-data notice.
- Never imply real-time railway availability.
- Never represent simulated payment as an actual financial transaction.

# 8. Recommended Engineering Decisions

The following are recommended starting defaults for the MVP. They are proposals, not yet approved business rules.

| Area | Recommended Approach |
|---|---|
| Seat reservation | Temporary backend-controlled hold |
| Reservation duration | 5 minutes |
| Maximum seats per booking | 4 |
| Payment | Simulated payment |
| Payment confirmation | Backend-controlled |
| Admin account | Securely provisioned by the system owner |
| Booking reference | Unique, non-sequential public reference |
| Cancellation | Only eligible future bookings |
| Refund | Simulated status, no real money |
| Demo information | Clearly labelled unofficial |

These values will need to be finalized during detailed business-rule design.

# 9. Feasibility Assessment

| Feasibility Area | Assessment |
|---|---|
| Technical | Feasible |
| Operational | Feasible |
| Economic | Feasible with cost control |
| Schedule | Feasible with incremental milestones |
| Security | Feasible, requires careful implementation |
| Data integration | Feasible with application-owned demo data |

## Final Recommendation

**GO — RailwayX is suitable for MVP development.**

However, development should not begin immediately after this stage. Database design, system architecture, user journeys, API contracts, and detailed booking rules should be prepared first.

The project must prioritize booking correctness and data integrity over visual complexity.

# 10. Stage Approval

**Document:** RX-FRA-001  
**Version:** 1.0  
**Approval Authority:** Project Owner  
**Status:** Pending Review

**End of Document**