# RailwayX
# Software Requirements Specification (SRS)

| Document Information | Details |
|---|---|
| Project Name | RailwayX |
| Document ID | RX-SRS-001 |
| Version | 1.1 |
| Document Type | Software Requirements Specification |
| Project Scope | Minimum Viable Product (MVP) |
| Status | Approved |
| Prepared For | RailwayX Development Project |

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements of RailwayX, an independent educational railway ticket booking web application inspired by passenger railway booking workflows in Bangladesh.

It establishes the expected system behavior, user responsibilities, operational constraints, and quality requirements before implementation.

### 1.2 Project Scope

RailwayX MVP will provide:

- Passenger registration and authentication.
- Train search by source, destination, and journey date.
- Train schedule and fare information.
- Coach and seat selection.
- Temporary seat reservation.
- Simulated payment.
- Booking confirmation and e-ticket access.
- Booking history and eligible cancellation.
- Administrative management of railway demonstration data.

RailwayX is an independent educational project. It is not an official Bangladesh Railway service.

### 1.3 Intended Audience

- Project owner
- Developers
- UI/UX designers
- Testers
- Academic reviewers

### 1.4 Definitions

| Term | Description |
|---|---|
| Passenger | An authenticated user who searches and books tickets |
| Administrator | An authorized user who manages application data |
| Schedule | A train journey on a specific date |
| Journey Seat | A seat associated with a particular schedule |
| Reservation | A temporary hold on selected seats |
| Booking | A passenger's booking record |
| Simulated Payment | An educational payment simulation |
| Reservation Expiry | The end of the temporary seat hold period |

---

## 2. Overall System Description

### 2.1 Product Perspective

RailwayX follows a client-server architecture with a separate frontend and backend.

- Frontend: Next.js and TypeScript
- Backend: Node.js and Express.js
- Database: MongoDB
- UI: Tailwind CSS and ShadCN UI

### 2.2 User Categories

**Passenger**
- Register and log in.
- Search trains.
- View schedules and fares.
- Select available seats.
- Reserve seats temporarily.
- Complete simulated payment.
- Access confirmed tickets.
- View booking history.
- Cancel eligible bookings.

**Administrator**
- Access the admin dashboard.
- Manage stations, trains, routes, schedules, coaches, seats, and fares.
- Monitor bookings.
- Maintain application-owned demonstration data.

### 2.3 Operating Environment

RailwayX will operate as a responsive web application accessible through modern desktop and mobile browsers.

### 2.4 Constraints

- RailwayX will use its own demonstration data.
- No unauthorized official railway API access is permitted.
- Payment processing will be simulated in the MVP.
- Backend services remain authoritative for fares, seat availability, reservation status, and booking status.
- Administrative operations require server-side authorization.

---

## 3. Functional Requirements

### 3.1 Authentication and User Management

| ID | Requirement |
|---|---|
| FR-01 | The system shall allow passengers to register using required account information. |
| FR-02 | The system shall prevent duplicate accounts using the unique email address. |
| FR-03 | The system shall securely hash user passwords. |
| FR-04 | The system shall allow registered passengers to log in and log out. |
| FR-05 | The system shall provide authenticated access to protected passenger features. |
| FR-06 | The system shall restrict administrative features to authorized administrators. |
| FR-07 | The system shall allow passengers to view and update permitted profile information. |

### 3.2 Train Search and Information

| ID | Requirement |
|---|---|
| FR-08 | The system shall allow passengers to search trains by source station, destination station, and journey date. |
| FR-09 | The system shall display matching train schedules. |
| FR-10 | The system shall display train details, departure time, arrival time, and route information. |
| FR-11 | The system shall display applicable fare information. |
| FR-12 | The system shall display seat availability for a selected schedule. |
| FR-13 | The system shall clearly identify schedules and fares as demonstration data. |

### 3.3 Seat Selection and Reservation

| ID | Requirement |
|---|---|
| FR-14 | The system shall display coaches and their seat layouts. |
| FR-15 | The system shall allow passengers to select available seats. |
| FR-16 | The system shall validate selected seats on the backend before creating a reservation. |
| FR-17 | The system shall create a temporary reservation for successfully selected seats. |
| FR-18 | The system shall assign a fixed 10-minute hold duration to each successfully created active reservation. |
| FR-19 | The system shall calculate reservation expiry using the backend server timestamp. |
| FR-20 | The system shall prevent another passenger from reserving seats held by an active reservation. |
| FR-21 | The system shall expire reservations that are not successfully completed within the hold period. |
| FR-22 | The system shall release seats associated with expired reservations, provided they have not been assigned to a valid booking. |

### 3.4 Booking and Payment

| ID | Requirement |
|---|---|
| FR-23 | The system shall allow passengers to create a pending booking using a valid active reservation. |
| FR-24 | The system shall display booking details and fare summaries before payment. |
| FR-25 | The system shall provide a simulated payment process. |
| FR-26 | The system shall validate reservation validity before confirming a booking. |
| FR-27 | The system shall confirm a booking only after successful simulated payment processing. |
| FR-28 | The system shall handle failed payment attempts without incorrectly confirming a booking. |
| FR-29 | The system shall generate a unique booking reference for confirmed bookings. |
| FR-30 | The system shall provide access to confirmed e-ticket information. |

### 3.5 Booking Management

| ID | Requirement |
|---|---|
| FR-31 | The system shall allow passengers to view their own booking history. |
| FR-32 | The system shall allow passengers to view individual booking details. |
| FR-33 | The system shall allow cancellation of eligible bookings according to the defined cancellation rules. |
| FR-34 | The system shall prevent passengers from accessing or modifying another passenger's booking. |

### 3.6 Administration

| ID | Requirement |
|---|---|
| FR-35 | The system shall provide an administrative dashboard. |
| FR-36 | The system shall allow administrators to manage station information. |
| FR-37 | The system shall allow administrators to manage train information. |
| FR-38 | The system shall allow administrators to manage routes and schedules. |
| FR-39 | The system shall allow administrators to manage coaches, seats, and fares. |
| FR-40 | The system shall allow administrators to monitor booking records. |

---

## 4. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | Common search and read operations should return responses within a reasonable time under expected MVP load. |
| NFR-02 | Concurrency | The system must prevent simultaneous successful reservations of the same journey seat. |
| NFR-03 | Security | Protected resources must require authentication. |
| NFR-04 | Authorization | Role-based access must be enforced on the backend. |
| NFR-05 | Password Security | Passwords must be stored using secure password hashing. |
| NFR-06 | Validation | All critical input must be validated on the backend. |
| NFR-07 | Data Integrity | Booking and seat state changes must remain consistent. |
| NFR-08 | Reliability | Expired reservations must not remain usable for booking confirmation. |
| NFR-09 | Maintainability | The backend must follow modular and layered organization. |
| NFR-10 | Usability | The interface must be responsive and understandable. |
| NFR-11 | Accessibility | Important controls must have accessible labels and clear states. |
| NFR-12 | Configuration | Secrets and environment-specific values must be stored in environment variables. |
| NFR-13 | Extensibility | The architecture should allow future authorized integrations. |
| NFR-14 | Error Handling | The system must return consistent and safe error responses. |
| NFR-15 | Testing | Critical booking and reservation logic must be covered by automated tests. |
| NFR-16 | Data Transparency | Demonstration schedules, fares, and payments must not be presented as official live railway services. |
| NFR-17 | Payment Integrity | Payment confirmation must be handled by backend-controlled logic. |
| NFR-18 | Reservation Expiry | The backend must enforce the fixed 10-minute reservation hold duration using server time. |

---

## 5. Core Business Constraints

1. Only authenticated passengers may create reservations and bookings.
2. A passenger may access only their own booking records.
3. Administrative operations require verified administrator authorization.
4. The same journey seat cannot be held by multiple active reservations simultaneously.
5. An active reservation has a fixed 10-minute hold duration.
6. Reservation expiry is calculated from the successful creation time recorded by the backend.
7. The backend must reject booking confirmation when the reservation has expired.
8. Expired reservations must release their seats safely.
9. A booking can become CONFIRMED only after successful payment processing and valid reservation verification.
10. Frontend countdown timers are informational and cannot determine reservation validity.
11. The backend is authoritative for fare, seat availability, reservation status, and booking status.
12. RailwayX uses demonstration railway data and simulated payments.

---

## 6. Reservation Hold Policy

### 6.1 Finalized Decision

**Reservation Hold Duration: 10 Minutes (600 Seconds)**

The reservation hold period begins when the backend successfully creates a reservation with `ACTIVE` status.

The backend calculates:

`expiresAt = reservationCreatedAt + 10 minutes`

### 6.2 Expected System Behavior

1. The passenger submits a seat reservation request.
2. The backend validates seat availability.
3. The backend successfully creates an ACTIVE reservation.
4. The backend records the reservation creation time and calculates `expiresAt`.
5. The selected seats remain unavailable to other passengers during the valid hold period.
6. The passenger completes the simulated payment and booking confirmation before expiry.
7. If the reservation expires first, the backend marks it EXPIRED and releases its seats safely.
8. The backend rejects confirmation attempts using expired reservations.

### 6.3 Authority

- Backend server time determines reservation validity.
- Frontend countdown is display-only.
- The backend must check expiry during reservation access and booking confirmation.
- A cleanup process may release expired seats, but cleanup timing must not determine whether a reservation is valid.

---

## 7. MVP Assumptions and Open Decisions

The following decisions remain subject to future confirmation:

| Topic | Status |
|---|---|
| Reservation hold duration | Finalized: 10 minutes |
| Payment method | Simulated payment |
| Railway data source | Application-owned demonstration data |
| Maximum seats per booking | To be finalized |
| Cancellation deadline and charges | To be finalized |
| Refund behavior | Simulated / to be finalized |
| Passenger detail fields | To be finalized |
| Booking reference format | To be finalized |
| Booking advance window | To be finalized |
| Coach and seat layout | MVP configuration |

---

## 8. Acceptance Criteria

The MVP will satisfy the SRS when:

- Passengers can register and authenticate successfully.
- Train search returns matching demonstration schedules.
- Passengers can view schedules, fares, and seat availability.
- The backend prevents duplicate active reservations for the same journey seat.
- A successful reservation receives a 10-minute expiry timestamp.
- An expired reservation cannot be used to confirm a booking.
- Expired reservation seats are safely released.
- Successful simulated payment can confirm a valid booking.
- Failed payment does not incorrectly confirm a booking.
- Passengers cannot access another passenger's bookings.
- Only authorized administrators can modify railway data.
- Demonstration data is clearly distinguished from official live information.

---

## 9. Approval

| Role | Status |
|---|---|
| Project Owner | Approved |
| Requirements Review | Approved |
| Reservation Hold Decision | Finalized: 10 Minutes |