# RailwayX

# User Journey & Workflow Specification

| Document Information | Details |
|---|---|
| Project Name | RailwayX |
| Document ID | RX-UJ-001 |
| Version | 1.1 |
| Document Type | User Journey Specification |
| Project Scope | Minimum Viable Product (MVP) |
| Status | Draft |
| Prepared For | RailwayX Development Project |

---

# 1. Introduction

## 1.1 Purpose

This document defines the user journeys and interaction workflows of RailwayX. It describes how different user types interact with the system to accomplish their intended objectives.

The document establishes a clear understanding of user interactions, system responses, alternative scenarios, and expected outcomes before implementation begins.

## 1.2 Scope

This document covers the primary workflows of the two authorized user categories:

- Passenger
- Administrator

It focuses on authentication, train discovery, seat selection, reservation, booking, simulated payment, ticket management, and administrative operations.

## 1.3 User Journey Objectives

The primary objectives are to:

- Define a consistent user experience.
- Identify the sequence of user actions and system responses.
- Identify alternative and failure scenarios.
- Establish clear boundaries between passenger and administrator operations.
- Provide a reference for UI/UX design, API development, and functional testing.

---

# 2. User Classification

RailwayX supports two primary user categories.

## 2.1 Passenger

A Passenger is an authenticated user who uses RailwayX to search for railway journeys and manage ticket bookings.

**Primary Objectives:**

- Discover suitable trains.
- Review journey schedules and fares.
- Select available seats.
- Complete a simulated booking.
- Access confirmed tickets.
- Manage existing bookings.

## 2.2 Administrator

An Administrator is an authorized system user responsible for maintaining railway demo data and monitoring booking activities.

**Primary Objectives:**

- Maintain railway information.
- Manage trains, stations, routes, and schedules.
- Configure coach, seat, and fare information.
- Monitor passenger bookings.
- Maintain the accuracy of application-owned demo data.

---

# 3. Passenger User Journeys

## 3.1 Account Registration and Authentication

**Journey ID:** UJ-P-01

**Objective:** Allow passengers to create accounts and securely access RailwayX.

**Preconditions:**

- Passenger has access to the application.
- Passenger does not already have an account using the same unique registration identifier.

**Main Flow:**

1. Passenger opens the RailwayX application.
2. Passenger navigates to the Registration page.
3. Passenger enters the required account information.
4. Frontend performs basic input validation.
5. Registration request is submitted to the backend.
6. Backend validates the information and checks account uniqueness.
7. Password is securely hashed.
8. Passenger account is created in the database.
9. Passenger receives registration success feedback.
10. Passenger proceeds to login.
11. Backend verifies the submitted credentials.
12. An authenticated session is established.
13. Passenger is redirected to the appropriate application page.

**Alternative and Exception Flows:**

- A required field is missing: System displays validation feedback.
- Registration identifier already exists: System rejects duplicate registration.
- Invalid credentials: System rejects authentication.
- Server or database error: System displays an appropriate error message.

**Postconditions:**

- Passenger account exists after successful registration.
- Passenger is authenticated after successful login.

## 3.2 Train Search and Discovery

**Journey ID:** UJ-P-02

**Objective:** Allow passengers to discover trains for a selected journey.

**Preconditions:**

- Railway station and schedule demo data exist.
- Search functionality is available.

**Main Flow:**

1. Passenger opens the Train Search interface.
2. Selects the source station.
3. Selects the destination station.
4. Selects the journey date.
5. Submits the search request.
6. Frontend sends the search parameters to the backend.
7. Backend validates the journey information.
8. Backend retrieves matching demo schedules.
9. System evaluates the applicable journey and class information.
10. Matching train results are returned.
11. Passenger reviews the available train options.

**Search Result Information:**

- Train name and number.
- Source and destination.
- Departure and arrival information.
- Available travel classes.
- Applicable demo fares.
- Seat availability information.

**Alternative and Exception Flows:**

- Source and destination are identical: Reject the search.
- Journey information is invalid: Display validation feedback.
- No matching trains are found: Display an appropriate empty state.
- Schedule information is unavailable: Display a clear availability message.

**Postconditions:**

- Matching train information is displayed, or an appropriate result message is shown.

## 3.3 Train Selection and Seat Reservation

**Journey ID:** UJ-P-03

**Objective:** Allow passengers to select seats and temporarily reserve them.

**Preconditions:**

- Passenger is authenticated.
- A valid train journey has been selected.
- Seat and coach information exists.

**Main Flow:**

1. Passenger selects a train from the search results.
2. System displays detailed journey information.
3. Passenger selects a travel class.
4. System retrieves the relevant coach and seat layout.
5. System displays current seat availability.
6. Passenger selects one or more available seats.
7. Passenger proceeds to the booking summary.
8. Backend independently validates the selected seats.
9. Backend attempts to reserve the requested seats.
10. Successful reservation creates a temporary seat hold.
11. System displays the reservation and booking summary.

**Alternative and Exception Flows:**

- A selected seat is no longer available: System asks the passenger to select another seat.
- Another passenger reserves the same seat first: The conflicting reservation is rejected.
- Reservation creation fails: System displays an error.
- Reservation expires: The temporary hold becomes invalid and the seats become eligible for reservation again.

**Postconditions:**

- Selected seats are temporarily reserved when the reservation succeeds.
- No permanent booking confirmation exists at this stage.

## 3.4 Simulated Payment and Booking Confirmation

**Journey ID:** UJ-P-04

**Objective:** Complete a simulated payment and confirm a valid booking.

**Preconditions:**

- Passenger is authenticated.
- A valid temporary seat reservation exists.
- Booking summary has been generated.

**Main Flow:**

1. Passenger reviews the booking summary.
2. System displays the payable demo amount.
3. Passenger initiates simulated payment.
4. Backend validates the booking and reservation state.
5. Simulated payment process generates a payment result.
6. Backend verifies that the reservation is still valid.
7. Backend processes the booking confirmation.
8. Booking status is updated to Confirmed.
9. Payment status is updated to Successful.
10. System returns the booking confirmation.
11. Passenger receives the booking reference.
12. Passenger can access the e-ticket.

**Alternative and Exception Flows:**

- Simulated payment fails: Booking remains unconfirmed.
- Reservation expires before confirmation: Confirmation is rejected.
- Repeated payment request: Duplicate confirmation must be prevented.
- Database operation fails: The system must preserve booking and payment consistency.

**Postconditions:**

- Successful flow results in a confirmed booking.
- Failed flow does not produce a confirmed booking.

**Important:** Payment simulation does not represent a real financial transaction.

## 3.5 E-Ticket and Booking History

**Journey ID:** UJ-P-05

**Objective:** Allow passengers to access their booking records and confirmed tickets.

**Preconditions:**

- Passenger is authenticated.
- Passenger has existing booking records.

**Main Flow:**

1. Passenger opens the My Bookings section.
2. Frontend requests the passenger's booking records.
3. Backend verifies passenger identity.
4. Backend retrieves only the authenticated passenger's bookings.
5. System displays booking history.
6. Passenger selects a specific booking.
7. System displays detailed booking information.
8. If the booking is confirmed, the passenger can view its e-ticket.

**Alternative and Exception Flows:**

- No bookings exist: Display an appropriate empty state.
- Booking does not belong to the passenger: Deny access.
- Booking reference is invalid: Display a not-found response.

**Postconditions:**

- Passenger can access only authorized booking information.

## 3.6 Booking Cancellation

**Journey ID:** UJ-P-06

**Objective:** Allow passengers to cancel eligible bookings.

**Preconditions:**

- Passenger is authenticated.
- The selected booking belongs to the passenger.
- Booking satisfies the configured cancellation conditions.

**Main Flow:**

1. Passenger opens My Bookings.
2. Selects an existing booking.
3. System retrieves booking information.
4. Backend evaluates cancellation eligibility.
5. System displays cancellation information.
6. Passenger requests cancellation.
7. Passenger confirms the cancellation.
8. Backend validates the booking state again.
9. Booking is cancelled.
10. Related seat availability is updated according to the cancellation rules.
11. System displays the cancellation result.

**Alternative and Exception Flows:**

- Booking is not eligible: Cancellation is rejected.
- Booking has already been cancelled: System prevents duplicate cancellation.
- Booking does not belong to the passenger: Access is denied.
- Cancellation processing fails: Booking state remains consistent.

**Postconditions:**

- Eligible booking is marked as Cancelled.
- Associated seat availability is updated according to the defined rules.

---

# 4. Administrator User Journeys

## 4.1 Administrator Authentication

**Journey ID:** UJ-A-01

**Objective:** Provide secure access to administrative functionality.

**Preconditions:**

- An administrator account has been provisioned.
- Administrator has valid credentials.

**Main Flow:**

1. Administrator opens the admin login interface.
2. Enters authentication credentials.
3. Frontend submits the login request.
4. Backend verifies the credentials.
5. Backend verifies the administrator role.
6. Authenticated administrator accesses the admin dashboard.

**Alternative and Exception Flows:**

- Invalid credentials: Access is rejected.
- User lacks administrator permission: Access is denied.
- Authentication service fails: An appropriate error is displayed.

**Postconditions:**

- Only an authenticated and authorized administrator can access protected administrative functionality.

## 4.2 Railway Data Management

**Journey ID:** UJ-A-02

**Objective:** Maintain application-owned railway demo data.

**Preconditions:**

- Administrator is authenticated and authorized.
- Admin management interfaces are available.

**Main Flow:**

1. Administrator opens the dashboard.
2. Selects a management category.
3. System displays existing records.
4. Administrator chooses an operation.
5. Administrator creates, views, or updates the relevant information.
6. Frontend submits the operation to the backend.
7. Backend validates the request and business constraints.
8. Valid changes are persisted in MongoDB.
9. System returns the operation result.
10. Updated information is displayed.

**Management Categories:**

- Stations
- Trains
- Routes
- Schedules
- Coaches and seats
- Fare information

**Alternative and Exception Flows:**

- Invalid data: Operation is rejected.
- Referenced record does not exist: Operation is rejected.
- Conflicting data: System displays an appropriate validation error.
- Unauthorized request: Backend denies the operation.

**Postconditions:**

- Valid administrative changes are persisted.
- Invalid changes do not corrupt existing data.

## 4.3 Booking Monitoring

**Journey ID:** UJ-A-03

**Objective:** Allow administrators to monitor application booking activities.

**Preconditions:**

- Administrator is authenticated.
- Booking records exist or the monitoring interface is available.

**Main Flow:**

1. Administrator opens the booking management section.
2. Backend verifies administrator authorization.
3. System retrieves booking records.
4. System displays relevant booking information.
5. Administrator reviews booking references, journey details, and booking statuses.

**Postconditions:**

- Administrator can monitor booking records according to authorized access permissions.

---

# 5. High-Level Passenger Journey Diagram

The following diagram illustrates the complete passenger booking journey, from opening RailwayX and searching for trains to reservation, simulated payment, booking confirmation, and e-ticket generation.

![RailwayX Passenger Booking Journey](./images/01-passenger-booking-journey.png)

**Figure 5.1:** High-Level Passenger Booking Journey.

---

# 6. User Journey Summary

| Journey ID | User | Journey | Expected Outcome |
|---|---|---|---|
| UJ-P-01 | Passenger | Registration & Login | Authenticated account |
| UJ-P-02 | Passenger | Train Search | Matching journey results |
| UJ-P-03 | Passenger | Seat Reservation | Temporary seat hold |
| UJ-P-04 | Passenger | Payment & Booking | Confirmed booking |
| UJ-P-05 | Passenger | Ticket & History | Authorized booking access |
| UJ-P-06 | Passenger | Cancellation | Updated booking state |
| UJ-A-01 | Admin | Authentication | Protected admin access |
| UJ-A-02 | Admin | Data Management | Updated demo data |
| UJ-A-03 | Admin | Booking Monitoring | Booking overview |

---

# 7. Cross-Cutting System Rules

The following rules apply across the user journeys:

1. Authentication must be verified for protected passenger operations.
2. Administrator permissions must be enforced on the backend.
3. Passengers must only access their own booking records.
4. Seat availability must be validated at reservation time.
5. Temporary reservations must have an expiry mechanism.
6. Booking confirmation must require a valid reservation and successful simulated payment.
7. Repeated requests must not create duplicate booking confirmations.
8. All critical state transitions must preserve data consistency.
9. System errors must not expose sensitive internal information.
10. Railway schedules and fares must be clearly identified as unofficial demo information.

---

# 8. Document Completion Criteria

This document will be considered complete when:

- All primary user types are identified.
- Passenger journeys are defined.
- Administrator journeys are defined.
- Main and alternative flows are documented.
- Important preconditions and postconditions are specified.
- High-level workflows are reviewed and approved.

---

# 9. Document Approval

| Document Information | Details |
|---|---|
| Document ID | RX-UJ-001 |
| Version | 1.1 |
| Approval Authority | Project Owner |
| Status | Pending Review |

**End of Document**