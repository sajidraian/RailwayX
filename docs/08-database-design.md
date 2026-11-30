# RailwayX
# Database Design Document

| Document Information | Details |
|---|---|
| Project Name | RailwayX |
| Document ID | RX-DB-001 |
| Version | 1.1 |
| Document Type | Database Design Specification |
| Database | MongoDB |
| Project Scope | MVP |
| Status | Draft |

---

## 1. Introduction

### 1.1 Purpose

This document defines the database structure, collections, relationships, indexes, and data integrity requirements for RailwayX.

### 1.2 Database Technology

RailwayX uses MongoDB as its primary database.

**Database Name:** `railwayx_db`

### 1.3 Design Principles

- Use collections based on business entities.
- Keep static coach seat layouts separate from schedule-specific seat states.
- Enforce uniqueness through database indexes.
- Keep booking and reservation state transitions consistent.
- Use atomic operations for seat reservation.
- Use MongoDB transactions where multi-document consistency requires them and the deployment supports transactions.
- Never rely on frontend validation for data integrity.

---

## 2. Database Collections Overview

RailwayX MVP uses the following 11 collections:

| No. | Collection | Purpose |
|---|---|---|
| 1 | users | Passenger and administrator accounts |
| 2 | stations | Railway station information |
| 3 | trains | Train information |
| 4 | routes | Train route and ordered stops |
| 5 | schedules | Train journeys on specific dates |
| 6 | coaches | Coach information and static seat layouts |
| 7 | journeySeats | Schedule-specific seat availability and state |
| 8 | fares | Fare configuration |
| 9 | reservations | Temporary seat reservations |
| 10 | bookings | Passenger booking records |
| 11 | payments | Simulated payment records |

---

## 3. Collection Design

### 3.1 users

**Purpose:** Stores passenger and administrator account information.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| fullName | String | User's full name |
| email | String | Unique email address |
| phone | String | Contact number |
| passwordHash | String | Securely hashed password |
| role | String | PASSENGER or ADMIN |
| isActive | Boolean | Account status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Unique index on `email`.
- Index on `role` where useful for administration.

**Rules**
- Passwords must never be stored in plain text.
- Public registration must not allow users to assign themselves ADMIN.
- Role changes require authorized administrative control.

### 3.2 stations

**Purpose:** Stores station information.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Station identifier |
| name | String | Station name |
| stationCode | String | Unique station code |
| city | String | City or area |
| isActive | Boolean | Availability status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Unique index on `stationCode`.
- Index on `name`.

### 3.3 trains

**Purpose:** Stores train information.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Train identifier |
| trainName | String | Train name |
| trainNumber | String | Unique train number |
| description | String | Optional description |
| isActive | Boolean | Train status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Unique index on `trainNumber`.
- Index on `trainName`.

### 3.4 routes

**Purpose:** Defines the route and ordered station stops for a train.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Route identifier |
| trainId | ObjectId | Reference to trains |
| routeName | String | Route name |
| stops | Array | Ordered route stops |
| stops.stationId | ObjectId | Reference to stations |
| stops.stopOrder | Number | Stop sequence |
| stops.arrivalTime | String | Arrival time |
| stops.departureTime | String | Departure time |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Index on `trainId`.

### 3.5 schedules

**Purpose:** Stores date-specific train journeys.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Schedule identifier |
| trainId | ObjectId | Reference to trains |
| routeId | ObjectId | Reference to routes |
| journeyDate | Date | Journey date |
| departureTime | String | Departure time |
| arrivalTime | String | Arrival time |
| status | String | SCHEDULED, CANCELLED, COMPLETED |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Compound index on `{ trainId: 1, journeyDate: 1 }`.
- Index on `routeId`.

### 3.6 coaches

**Purpose:** Stores coach configuration and static seat layouts.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Coach identifier |
| trainId | ObjectId | Reference to trains |
| coachName | String | Coach label |
| classType | String | Seat class |
| seats | Array | Static seat definitions |
| seats.seatNumber | String | Seat label |
| seats.seatType | String | Seat category |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Compound index on `{ trainId: 1, coachName: 1 }`.

Static seat definitions describe the coach layout. They do not store the live availability of a particular journey.

### 3.7 journeySeats

**Purpose:** Stores the availability and reservation state of each seat for a specific schedule.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Journey seat identifier |
| scheduleId | ObjectId | Reference to schedules |
| coachId | ObjectId | Reference to coaches |
| seatNumber | String | Seat label |
| status | String | AVAILABLE, HELD, BOOKED |
| reservationId | ObjectId / null | Active reservation reference |
| bookingId | ObjectId / null | Confirmed booking reference |
| holdExpiresAt | Date / null | Reservation expiry timestamp |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Required Unique Index**

`{ scheduleId: 1, coachId: 1, seatNumber: 1 }`

This ensures that one seat has only one journey-specific state record for a schedule.

**Rules**
- AVAILABLE seats may be reserved.
- HELD seats are unavailable while the associated reservation remains valid.
- BOOKED seats belong to a confirmed booking.
- Expired holds must be released safely.
- Backend operations must validate the associated reservation before changing seat state.

### 3.8 fares

**Purpose:** Stores fare configuration for train journeys and seat classes.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Fare identifier |
| trainId | ObjectId | Reference to trains |
| routeId | ObjectId | Reference to routes |
| classType | String | Seat class |
| amount | Number | Fare amount |
| currency | String | Currency code, e.g. BDT |
| isActive | Boolean | Fare status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Index on `trainId`.
- Index on `routeId`.
- Index on `classType`.

The backend calculates the applicable fare. The frontend must not be trusted to submit an authoritative total.

### 3.9 reservations

**Purpose:** Stores temporary seat holds created by passengers.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Reservation identifier |
| userId | ObjectId | Reference to users |
| scheduleId | ObjectId | Reference to schedules |
| seats | Array | Reserved seat references |
| seats.coachId | ObjectId | Coach reference |
| seats.seatNumber | String | Seat label |
| totalFare | Number | Calculated reservation fare |
| status | String | ACTIVE, EXPIRED, CONFIRMED |
| expiresAt | Date | Exact reservation expiry timestamp |
| createdAt | Date | Reservation creation timestamp |
| updatedAt | Date | Last update timestamp |

**Reservation Hold Policy**

The MVP reservation hold duration is finalized at **10 minutes (600 seconds)**.

The backend calculates:

`expiresAt = createdAt + 10 minutes`

The timestamp must be generated using backend server time after the reservation is successfully created.

**Indexes**
- Index on `{ userId: 1, createdAt: -1 }`.
- Index on `{ status: 1, expiresAt: 1 }`.
- Index on `expiresAt` for expiry processing where appropriate.

**Important**
- Do not use a MongoDB TTL index as the mechanism for releasing journey seats.
- Reservation expiry must be enforced by backend business logic.
- A cleanup worker or scheduled process may identify expired reservations and release seats.
- Booking confirmation must independently verify reservation validity even if cleanup has not yet run.

### 3.10 bookings

**Purpose:** Stores booking records created from reservations.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Booking identifier |
| bookingReference | String | Unique booking reference |
| userId | ObjectId | Reference to users |
| scheduleId | ObjectId | Reference to schedules |
| reservationId | ObjectId | Reference to reservations |
| passengerDetails | Array / Object | Passenger information snapshot |
| seats | Array | Booked seat details |
| totalFare | Number | Final calculated fare |
| status | String | PENDING_PAYMENT, CONFIRMED, CANCELLED |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Unique index on `bookingReference`.
- Index on `{ userId: 1, createdAt: -1 }`.
- Index on `reservationId`.

A pending booking must not cause a seat to be treated as confirmed unless the booking and payment workflow completes successfully.

### 3.11 payments

**Purpose:** Stores simulated payment attempts and outcomes.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Payment identifier |
| bookingId | ObjectId | Reference to bookings |
| reservationId | ObjectId | Reference to reservations |
| userId | ObjectId | Reference to users |
| amount | Number | Payment amount |
| paymentMethod | String | SIMULATED |
| transactionReference | String | Unique transaction reference |
| status | String | PENDING, SUCCESSFUL, FAILED |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

**Indexes**
- Unique index on `transactionReference`.
- Index on `bookingId`.
- Index on `reservationId`.

Payment confirmation must be idempotent so repeated requests do not create duplicate successful payment effects.

---

## 4. Collection Relationships

| Parent Collection | Related Collection | Relationship |
|---|---|---|
| users | reservations | One-to-many |
| users | bookings | One-to-many |
| users | payments | One-to-many |
| trains | routes | One-to-many |
| trains | schedules | One-to-many |
| trains | coaches | One-to-many |
| trains | fares | One-to-many |
| stations | routes | Referenced by route stops |
| routes | schedules | One-to-many |
| schedules | journeySeats | One-to-many |
| coaches | journeySeats | One-to-many |
| schedules | reservations | One-to-many |
| reservations | bookings | One-to-one or one-to-many by controlled workflow; MVP should prevent duplicate active booking confirmation |
| bookings | payments | One-to-many payment attempts |

**Relationship Diagram**

![RailwayX Database Relationship Overview](./images/05-database-relationship.png)

**Figure 4.1:** RailwayX Database Relationship Overview.

---

## 5. Indexing Strategy

| Collection | Index | Purpose |
|---|---|---|
| users | `{ email: 1 }` unique | Prevent duplicate accounts |
| stations | `{ stationCode: 1 }` unique | Unique station identification |
| trains | `{ trainNumber: 1 }` unique | Unique train identification |
| schedules | `{ trainId: 1, journeyDate: 1 }` | Schedule lookup |
| routes | `{ trainId: 1 }` | Train route lookup |
| coaches | `{ trainId: 1, coachName: 1 }` | Coach lookup |
| journeySeats | `{ scheduleId: 1, coachId: 1, seatNumber: 1 }` unique | Prevent duplicate seat-state records |
| reservations | `{ userId: 1, createdAt: -1 }` | Passenger reservation history |
| reservations | `{ status: 1, expiresAt: 1 }` | Expiry processing |
| bookings | `{ bookingReference: 1 }` unique | Booking lookup |
| bookings | `{ userId: 1, createdAt: -1 }` | Passenger booking history |
| payments | `{ transactionReference: 1 }` unique | Prevent duplicate transaction references |
| payments | `{ bookingId: 1 }` | Payment lookup |

Indexes must be validated against actual query patterns during implementation.

---

## 6. Reservation and Seat Concurrency Design

### 6.1 Reservation Creation

1. Passenger submits schedule and selected seat identifiers.
2. Backend validates the schedule and seat identifiers.
3. Backend verifies the current state of every requested seat.
4. Backend atomically changes eligible seats from AVAILABLE to HELD.
5. Backend creates the ACTIVE reservation with a server-generated expiry timestamp.
6. The reservation and seat updates must be coordinated so partial reservations are not left behind.

### 6.2 Hold Duration

**Finalized MVP duration: 10 minutes (600 seconds).**

- Hold starts when the backend successfully creates an ACTIVE reservation.
- `expiresAt` is calculated from backend server time.
- The same expiry timestamp is associated with the reservation and its held journey seats.
- Frontend countdown is informational only.

### 6.3 Reservation Expiry

When the current server time reaches or exceeds `expiresAt`:

1. The reservation is no longer valid for booking confirmation.
2. The backend marks the reservation EXPIRED.
3. The backend releases only the seats still held by that reservation.
4. Seat release must use conditional updates to avoid releasing seats belonging to another reservation or confirmed booking.
5. Expiry processing must be safe to retry.

A background cleanup process may process expired reservations. However, all critical operations must independently check the expiry timestamp.

### 6.4 Booking Confirmation

Before confirming a booking, the backend must verify:

- Reservation belongs to the requesting passenger.
- Reservation status is ACTIVE.
- Current server time is earlier than `expiresAt`.
- Requested seats still belong to that reservation.
- Payment result is valid according to the simulated payment workflow.

Expired reservations must never be confirmed.

### 6.5 Transaction and Atomicity

MongoDB transactions may be used for operations that update multiple documents and require all-or-nothing behavior. The deployment must support transactions, such as a replica set.

Atomic conditional updates and unique indexes remain essential even when transactions are used.

---

## 7. Data Integrity Rules

1. Every user must have a unique email address.
2. Every station must have a unique station code.
3. Every train must have a unique train number.
4. Every schedule-specific seat must have one unique state record.
5. A seat cannot be held by multiple active reservations simultaneously.
6. A confirmed booking must reference a valid reservation.
7. A booking must not be confirmed after reservation expiry.
8. Payment confirmation must not be applied multiple times.
9. Seat release must verify the current reservation reference before updating the seat.
10. Backend-calculated fares are authoritative.

---

## 8. Security Considerations

- Store password hashes only.
- Enforce ownership checks for reservations, bookings, and payments.
- Enforce administrator authorization on the backend.
- Validate ObjectId and all user-supplied identifiers.
- Never trust client-submitted fare, payment status, reservation status, or seat availability.
- Avoid exposing sensitive user information in API responses.
- Store secrets in environment variables.

---

## 9. MVP Database Assumptions

- MongoDB is the primary database.
- Railway data is application-owned demonstration data.
- Payment is simulated.
- Seat availability is maintained per schedule.
- Advanced segment-based seat reuse is outside MVP scope.
- The MVP uses a fixed 10-minute reservation hold.
- Cancellation and refund policies remain subject to separate finalization.

---

## 10. Approval

| Item | Status |
|---|---|
| Collection structure | Draft |
| Relationship design | Draft |
| Index strategy | Draft |
| Reservation concurrency design | Draft |
| Reservation hold duration | Finalized: 10 Minutes |