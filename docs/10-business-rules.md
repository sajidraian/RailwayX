# RailwayX
# Business Rules Specification

| Document Information | Details |
|---|---|
| Project Name | RailwayX |
| Document ID | RX-BR-001 |
| Version | 1.1 |
| Document Type | Business Rules Specification |
| Project Scope | MVP |
| Status | Reviewed |

---

## 1. Introduction

### 1.1 Purpose

This document defines the business rules that govern RailwayX operations, including authentication, train search, seat selection, reservation, booking, payment, cancellation, fare management, and administrative operations.

These rules must be enforced by the backend and database wherever applicable.

### 1.2 Scope

The rules apply to:

- Passenger operations
- Administrator operations
- Train search
- Schedule and fare information
- Seat availability
- Temporary reservations
- Booking confirmation
- Simulated payment
- Booking cancellation
- Data integrity and security

---

## 2. User and Access Control Rules

| Rule ID | Business Rule |
|---|---|
| BR-01 | A user must register before accessing authenticated passenger features. |
| BR-02 | Each user account must have a unique email address. |
| BR-03 | Passwords must be stored as secure password hashes. |
| BR-04 | Public registration must assign the PASSENGER role by default. |
| BR-05 | A user must authenticate before creating reservations or bookings. |
| BR-06 | A passenger may access only their own profile, reservations, bookings, and payment records. |
| BR-07 | Administrative features must be accessible only to users with a verified ADMIN role. |
| BR-08 | The backend must enforce authorization independently of frontend navigation or visibility. |

---

## 3. Train Search and Schedule Rules

| Rule ID | Business Rule |
|---|---|
| BR-09 | Train search must require a source station, destination station, and journey date. |
| BR-10 | Source and destination stations must be valid and active. |
| BR-11 | Source and destination stations must be different. |
| BR-12 | Search results must match the requested route and journey date. |
| BR-13 | Only eligible schedules should be presented as available for booking. |
| BR-14 | A cancelled schedule must not accept new reservations. |
| BR-15 | Train, route, and schedule information must originate from RailwayX application-owned data. |
| BR-16 | Demonstration schedules and fares must not be represented as official live railway information. |

---

## 4. Fare Management Rules

| Rule ID | Business Rule |
|---|---|
| BR-17 | Each applicable fare must be maintained in the fares collection. |
| BR-18 | Fare values must be non-negative valid monetary amounts. |
| BR-19 | The backend must calculate the applicable fare for selected seats. |
| BR-20 | The frontend must not be trusted to determine the authoritative booking total. |
| BR-21 | A pending booking must preserve the fare calculated by the backend for that booking workflow. |
| BR-22 | Changes to future fare configuration must not silently modify an already confirmed booking's stored fare. |

---

## 5. Seat Availability and Selection Rules

| Rule ID | Business Rule |
|---|---|
| BR-23 | Seat availability must be maintained separately for each train schedule. |
| BR-24 | Static coach seat layout must be separated from schedule-specific seat availability. |
| BR-25 | A seat can be reserved only when its journey-specific status is AVAILABLE. |
| BR-26 | A seat with a valid active hold must not be offered to another passenger. |
| BR-27 | A BOOKED seat must not be reserved again for the same schedule. |
| BR-28 | The backend must validate every selected seat before accepting a reservation. |
| BR-29 | A multi-seat reservation must succeed completely or fail without leaving a partial hold. |
| BR-30 | Atomic database operations and appropriate unique indexes must prevent duplicate seat reservations. |

---

## 6. Reservation Rules

| Rule ID | Business Rule |
|---|---|
| BR-31 | A reservation must be associated with an authenticated passenger. |
| BR-32 | A reservation must reference a valid schedule. |
| BR-33 | A reservation must contain at least one valid seat. |
| BR-34 | The backend must create a reservation only after successfully validating and holding all requested seats. |
| BR-35 | A successfully created reservation must initially have ACTIVE status. |
| BR-36 | The MVP reservation hold duration is fixed at 10 minutes (600 seconds). |
| BR-37 | The reservation hold period begins when the backend successfully creates the ACTIVE reservation. |
| BR-38 | The backend must calculate `expiresAt` using its server timestamp. |
| BR-39 | The expiry timestamp must equal the successful reservation creation time plus 10 minutes. |
| BR-40 | Seats held by an unexpired ACTIVE reservation must remain unavailable to other passengers. |
| BR-41 | A reservation is invalid when its status is not ACTIVE or the current server time is greater than or equal to `expiresAt`. |
| BR-42 | The backend must reject booking creation or confirmation attempts using an expired reservation. |
| BR-43 | An expired reservation must transition to EXPIRED. |
| BR-44 | Seats held by an expired reservation must be released to AVAILABLE only when they are still associated with that reservation and have not been booked. |
| BR-45 | Reservation expiry and seat release operations must be safe to retry and must not release seats belonging to another reservation or confirmed booking. |
| BR-46 | Frontend countdown timers are informational only and must never determine reservation validity. |

### 6.1 Reservation Hold Configuration

**Finalized MVP Decision**

| Configuration | Value |
|---|---|
| Reservation Hold Duration | 10 Minutes |
| Duration in Seconds | 600 |
| Initial Reservation Status | ACTIVE |
| Expired Reservation Status | EXPIRED |
| Expiry Timestamp Source | Backend Server Time |
| Expiry Enforcement | Backend |
| Frontend Countdown | Display Only |

**Expiry Calculation**

`expiresAt = reservationCreatedAt + 10 minutes`

**Important Implementation Rules**

1. The backend must generate the creation timestamp and expiry timestamp.
2. The backend must verify expiry before booking confirmation.
3. A cleanup process may identify and release expired reservations.
4. The system must not rely only on scheduled cleanup to determine whether a reservation is valid.
5. MongoDB TTL deletion must not be used as the mechanism for releasing held seats.
6. Delayed payment requests must not revive an expired reservation.

---

## 7. Booking Rules

| Rule ID | Business Rule |
|---|---|
| BR-47 | A booking must be associated with an authenticated passenger and a valid reservation. |
| BR-48 | A booking must reference the schedule and seats associated with its reservation. |
| BR-49 | A newly created booking must remain PENDING_PAYMENT until successful payment processing. |
| BR-50 | A booking may become CONFIRMED only after the backend verifies successful payment and a valid, unexpired reservation. |
| BR-51 | The backend must generate a unique booking reference. |
| BR-52 | Confirmed booking records must preserve passenger, schedule, seat, and fare information required for ticket access. |
| BR-53 | A passenger must not view or modify another passenger's booking. |

---

## 8. Payment Rules

| Rule ID | Business Rule |
|---|---|
| BR-54 | The MVP must use simulated payment rather than real payment processing. |
| BR-55 | The backend must control the payment and booking status transitions. |
| BR-56 | A successful simulated payment must not confirm a booking unless the associated reservation is still valid and unexpired. |
| BR-57 | A failed payment must not change a booking to CONFIRMED. |
| BR-58 | Payment confirmation must be idempotent so repeated requests do not create duplicate confirmation effects. |
| BR-59 | Payment records must reference the relevant booking, reservation, and authenticated passenger. |

---

## 9. Cancellation Rules

1. A passenger may request cancellation only for their own booking.
2. Cancellation must be permitted only when the booking satisfies the configured cancellation eligibility conditions.
3. The backend must validate cancellation eligibility.
4. A cancelled booking must transition to CANCELLED.
5. Seat release must occur only after the cancellation workflow has safely validated and updated the relevant booking and seat records.
6. A cancelled booking must not be treated as a confirmed active booking.
7. Refund processing is not a real payment operation in the MVP.
8. Exact cancellation deadlines, charges, and refund behavior remain subject to separate finalization.

---

## 10. Administrative Rules

1. Only authorized ADMIN users may create, update, or deactivate railway data.
2. Administrators may manage stations, trains, routes, schedules, coaches, seats, and fares.
3. Administrators may monitor booking records.
4. Administrative operations must be validated on the backend.
5. Deactivating a station, train, or schedule must not silently corrupt existing booking records.
6. Existing booking history must remain available for authorized review.
7. Administrative changes must not bypass reservation or booking integrity rules.

---

## 11. Database Integrity Rules

1. User email addresses must be unique.
2. Station codes must be unique.
3. Train numbers must be unique.
4. A schedule-specific seat must have one unique state record.
5. A journey seat must not have multiple active reservation owners.
6. A confirmed booking must reference valid schedule and seat information.
7. A payment must reference a valid booking.
8. Booking references and transaction references must be unique.
9. Seat state changes must be performed through backend-controlled operations.
10. Database indexes must support uniqueness and critical lookup operations.
11. Multi-document state changes must use transactions where required and supported.
12. Expiry processing must not overwrite a seat that has already been assigned to a valid booking or another reservation.

---

## 12. System-Level Rules

1. The backend is the authoritative source for business decisions.
2. Frontend validation is for user experience and does not replace backend validation.
3. Errors must be returned using consistent API response structures.
4. Secrets must be stored in environment variables.
5. Sensitive user information must not be exposed unnecessarily.
6. Authentication and authorization must be checked for every protected operation.
7. Demonstration data must be clearly labelled.
8. Real railway data integration requires authorized access.
9. The MVP must remain a modular monolith rather than introducing unnecessary microservices.
10. Critical reservation, booking, and payment workflows must be tested.

---

## 13. MVP Assumptions and Pending Decisions

| Topic | Decision / Status |
|---|---|
| Reservation hold duration | Finalized: 10 minutes |
| Reservation expiry authority | Backend server time |
| Payment method | Simulated |
| Railway data | Application-owned demonstration data |
| Seat allocation | Schedule-specific seat state |
| Advanced segment-based seat reuse | Out of MVP scope |
| Maximum seats per booking | To be finalized |
| Cancellation deadline | To be finalized |
| Cancellation charges | To be finalized |
| Refund workflow | To be finalized |
| Passenger detail fields | To be finalized |
| Booking reference format | To be finalized |

---

## 14. Enforcement Responsibility

| Rule Category | Primary Enforcement |
|---|---|
| Authentication | Backend authentication middleware |
| Role authorization | Backend authorization middleware |
| Train and schedule validation | Schedule service |
| Fare calculation | Fare service |
| Seat availability | Seat service and database |
| Reservation creation | Reservation service |
| Reservation expiry | Reservation service and expiry processor |
| Booking confirmation | Booking and payment services |
| Payment idempotency | Payment service and database |
| Booking ownership | Backend authorization and query filters |
| Administrative operations | Admin authorization and services |
| Data uniqueness | MongoDB indexes |

---

## 15. Approval

| Item | Status |
|---|---|
| Passenger and Admin Rules | Reviewed |
| Train and Fare Rules | Reviewed |
| Seat and Reservation Rules | Reviewed |
| Booking and Payment Rules | Reviewed |
| Database Integrity Rules | Reviewed |
| Reservation Hold Duration | Finalized: 10 Minutes |