# RailwayX
# API Documentation

| Document Information | Details |
|---|---|
| Project Name | RailwayX |
| Document ID | RX-API-001 |
| Version | 1.2 |
| Document Type | REST API Specification |
| Base Path | `/api/v1` |
| Project Scope | MVP |
| Status | Reviewed |

---

## 1. Introduction

### 1.1 Purpose

This document defines the REST API endpoints, request formats, response formats, authentication requirements, and business constraints for RailwayX.

### 1.2 API Technology

- Node.js
- Express.js
- TypeScript
- MongoDB
- JSON over HTTP/HTTPS

### 1.3 Base URL

Development:

`http://localhost:5000/api/v1`

Production base URL will be configured through environment variables.

### 1.4 API Design Principles

- Use resource-oriented REST endpoints.
- Use appropriate HTTP methods and status codes.
- Validate all request data on the backend.
- Enforce authentication and role-based authorization.
- Keep business logic out of route handlers.
- Return consistent response and error structures.
- Enforce reservation expiry and seat availability on the backend.

---

## 2. Authentication

Protected endpoints require a valid authenticated session or configured authentication token.

| Access Type | Description |
|---|---|
| Public | No authentication required |
| Passenger | Authenticated passenger |
| Admin | Authenticated administrator |
| Owner | Passenger may access only their own resource |

The backend must derive the authenticated user identity from the verified authentication context. It must not trust a user ID supplied by the client as proof of ownership.

---

## 3. API Endpoint Overview

### 3.1 Authentication Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register passenger |
| POST | `/auth/login` | Public | Authenticate user |
| POST | `/auth/logout` | Authenticated | End session |
| GET | `/auth/me` | Authenticated | Get current user |

### 3.2 User Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/users/me` | Passenger | Get own profile |
| PATCH | `/users/me` | Passenger | Update own profile |

### 3.3 Station Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/stations` | Public | List active stations |
| GET | `/stations/:id` | Public | Get station details |
| POST | `/admin/stations` | Admin | Create station |
| PATCH | `/admin/stations/:id` | Admin | Update station |
| DELETE | `/admin/stations/:id` | Admin | Deactivate station |

### 3.4 Train Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/trains` | Public | List active trains |
| GET | `/trains/:id` | Public | Get train details |
| POST | `/admin/trains` | Admin | Create train |
| PATCH | `/admin/trains/:id` | Admin | Update train |
| DELETE | `/admin/trains/:id` | Admin | Deactivate train |

### 3.5 Route Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/trains/:id/routes` | Public | Get train routes |
| POST | `/admin/routes` | Admin | Create route |
| PATCH | `/admin/routes/:id` | Admin | Update route |

### 3.6 Schedule Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/schedules` | Public | List schedules |
| GET | `/schedules/:id` | Public | Get schedule details |
| POST | `/admin/schedules` | Admin | Create schedule |
| PATCH | `/admin/schedules/:id` | Admin | Update schedule |

### 3.7 Seat Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/schedules/:id/seats` | Public | Get seat availability |

### 3.8 Reservation Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/reservations` | Passenger | Create seat reservation |
| GET | `/reservations/:id` | Owner | Get reservation details |
| DELETE | `/reservations/:id` | Owner | Cancel active reservation |

### 3.9 Booking Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Passenger | Create pending booking |
| GET | `/bookings/my` | Passenger | Get own bookings |
| GET | `/bookings/:id` | Owner | Get booking details |
| PATCH | `/bookings/:id/cancel` | Owner | Cancel eligible booking |

### 3.10 Payment Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/payments/simulate` | Passenger | Run simulated payment |
| GET | `/payments/:id` | Owner | Get payment details |

### 3.11 Fare Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/fares` | Public | Get applicable fare information |
| POST | `/admin/fares` | Admin | Create fare |
| PATCH | `/admin/fares/:id` | Admin | Update fare |

### 3.12 Admin Booking Module

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/admin/bookings` | Admin | Monitor bookings |

---

## 4. Request and Response Specifications

### 4.1 Passenger Registration

**Endpoint:** `POST /auth/register`

**Request Body**

```json
{
  "fullName": "Demo Passenger",
  "email": "passenger@example.com",
  "phone": "01700000000",
  "password": "SecurePassword123"
}
```

**Success Response — 201 Created**

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "id": "USER_OBJECT_ID",
    "fullName": "Demo Passenger",
    "email": "passenger@example.com",
    "role": "PASSENGER"
  }
}
```

Password hashes must never be returned.

### 4.2 Train Search

**Endpoint:** `GET /trains/search`

**Query Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| from | String | Yes | Source station identifier |
| to | String | Yes | Destination station identifier |
| date | String | Yes | Journey date |

**Example**

`GET /trains/search?from=STATION_ID_1&to=STATION_ID_2&date=2026-12-15`

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": [
    {
      "scheduleId": "SCHEDULE_OBJECT_ID",
      "trainName": "Suborno Express",
      "trainNumber": "701",
      "departureTime": "07:00",
      "arrivalTime": "12:20",
      "availableSeats": 42,
      "startingFare": 755,
      "currency": "BDT"
    }
  ],
  "notice": "Demonstration schedule and fare information"
}
```

### 4.3 Seat Availability

**Endpoint:** `GET /schedules/:id/seats`

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "scheduleId": "SCHEDULE_OBJECT_ID",
    "coaches": [
      {
        "coachId": "COACH_OBJECT_ID",
        "coachName": "KA",
        "classType": "AC",
        "seats": [
          {
            "seatNumber": "A1",
            "status": "AVAILABLE"
          },
          {
            "seatNumber": "A2",
            "status": "HELD"
          },
          {
            "seatNumber": "A3",
            "status": "BOOKED"
          }
        ]
      }
    ]
  }
}
```

Seat status values:

- `AVAILABLE`
- `HELD`
- `BOOKED`

The backend should evaluate expired holds before returning availability where necessary.

### 4.4 Create Reservation

**Endpoint:** `POST /reservations`

**Request Body**

```json
{
  "scheduleId": "SCHEDULE_OBJECT_ID",
  "seats": [
    {
      "coachId": "COACH_OBJECT_ID",
      "seatNumber": "A1"
    },
    {
      "coachId": "COACH_OBJECT_ID",
      "seatNumber": "A2"
    }
  ]
}
```

The passenger identity must be derived from the authenticated session.

**Success Response — 201 Created**

```json
{
  "success": true,
  "message": "Seats reserved successfully",
  "data": {
    "reservationId": "RESERVATION_OBJECT_ID",
    "status": "ACTIVE",
    "expiresAt": "2026-12-15T01:10:00.000Z",
    "holdDurationSeconds": 600,
    "totalFare": 1510,
    "currency": "BDT"
  }
}
```

**Reservation Rules**

- The backend validates all requested seats.
- All requested seats must be reserved successfully or the operation must fail without leaving a partial reservation.
- The backend calculates the fare.
- The backend creates the reservation with `ACTIVE` status.
- The backend generates `expiresAt` from server time.
- The fixed hold duration is 10 minutes (600 seconds).
- The frontend countdown must use the returned expiry timestamp for display only.
- The backend remains authoritative for expiry.

**Possible Errors**

- `404`: Schedule or seat not found.
- `409`: One or more seats are unavailable.
- `422`: Invalid reservation data.
- `401`: Authentication required.

### 4.5 Get Reservation

**Endpoint:** `GET /reservations/:id`

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "reservationId": "RESERVATION_OBJECT_ID",
    "status": "ACTIVE",
    "expiresAt": "2026-12-15T01:10:00.000Z",
    "holdDurationSeconds": 600,
    "remainingSeconds": 420
  }
}
```

`remainingSeconds` is informational. The backend must determine validity using its own current time and the stored expiry timestamp.

If the reservation has expired, the backend may process the expiry during this request and return the updated `EXPIRED` status.

### 4.6 Cancel Reservation

**Endpoint:** `DELETE /reservations/:id`

**Success Response — 200 OK**

```json
{
  "success": true,
  "message": "Reservation cancelled successfully"
}
```

The backend must release only seats that are still held by the specified reservation.

### 4.7 Create Pending Booking

**Endpoint:** `POST /bookings`

**Request Body**

```json
{
  "reservationId": "RESERVATION_OBJECT_ID",
  "passengerDetails": [
    {
      "fullName": "Demo Passenger",
      "age": 25
    }
  ]
}
```

**Success Response — 201 Created**

```json
{
  "success": true,
  "data": {
    "bookingId": "BOOKING_OBJECT_ID",
    "bookingReference": "RX-DEMO-001",
    "status": "PENDING_PAYMENT",
    "totalFare": 1510,
    "currency": "BDT"
  }
}
```

The backend must verify reservation ownership and validity before creating a pending booking.

An expired reservation cannot be used to create or confirm a booking.

### 4.8 Simulated Payment

**Endpoint:** `POST /payments/simulate`

**Request Body**

```json
{
  "bookingId": "BOOKING_OBJECT_ID",
  "paymentMethod": "SIMULATED",
  "result": "SUCCESS"
}
```

The `result` field is an educational simulator input only. It must never be treated as proof of payment in a real payment integration.

**Successful Response — 200 OK**

```json
{
  "success": true,
  "message": "Simulated payment successful",
  "data": {
    "paymentId": "PAYMENT_OBJECT_ID",
    "transactionReference": "TXN-DEMO-001",
    "paymentStatus": "SUCCESSFUL",
    "bookingStatus": "CONFIRMED"
  }
}
```

**Failed Response Example**

```json
{
  "success": false,
  "message": "Simulated payment failed",
  "data": {
    "paymentStatus": "FAILED",
    "bookingStatus": "PENDING_PAYMENT"
  }
}
```

**Payment and Reservation Rules**

- The backend verifies booking ownership.
- The backend verifies that the associated reservation is still ACTIVE.
- The backend verifies that current server time is earlier than `expiresAt`.
- The backend verifies that the seats are still held by the reservation.
- The backend controls the booking state transition.
- A repeated payment request must not create duplicate confirmation effects.
- An expired reservation must not be confirmed even if the frontend countdown has not updated.

### 4.9 Get Booking History

**Endpoint:** `GET /bookings/my`

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": [
    {
      "bookingId": "BOOKING_OBJECT_ID",
      "bookingReference": "RX-DEMO-001",
      "status": "CONFIRMED",
      "trainName": "Suborno Express",
      "journeyDate": "2026-12-15",
      "totalFare": 1510
    }
  ]
}
```

### 4.10 Cancel Booking

**Endpoint:** `PATCH /bookings/:id/cancel`

**Request Body**

```json
{
  "reason": "Change of travel plan"
}
```

**Success Response — 200 OK**

```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "bookingId": "BOOKING_OBJECT_ID",
    "status": "CANCELLED"
  }
}
```

Cancellation is subject to the applicable MVP cancellation rules.

---

## 5. Standard Response Format

### 5.1 Success

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

### 5.2 Error

```json
{
  "success": false,
  "message": "Request could not be processed",
  "error": {
    "code": "RESOURCE_CONFLICT",
    "details": []
  }
}
```

---

## 6. HTTP Status Codes

| Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful read or update |
| 201 | Created | Resource successfully created |
| 400 | Bad Request | Malformed request |
| 401 | Unauthorized | Authentication required or invalid |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Seat unavailable or state conflict |
| 422 | Unprocessable Entity | Validation failure |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |

---

## 7. Reservation Expiry Contract

### 7.1 Fixed Duration

The RailwayX MVP reservation hold duration is **10 minutes (600 seconds)**.

### 7.2 Start Time

The hold begins when the backend successfully creates an ACTIVE reservation.

### 7.3 Expiry Timestamp

The backend calculates:

`expiresAt = reservationCreatedAt + 10 minutes`

The backend server timestamp is authoritative.

### 7.4 Expiry Enforcement

The backend must:

1. Verify reservation status and expiry before booking confirmation.
2. Reject a reservation when current server time is greater than or equal to `expiresAt`.
3. Mark expired reservations as `EXPIRED`.
4. Release seats only when they are still held by that reservation.
5. Make expiry processing safe to retry.
6. Prevent an expired reservation from being revived by a delayed payment request.

### 7.5 Frontend Responsibility

The frontend may display a countdown using the returned `expiresAt` value. It must not decide whether a reservation is valid or extend its expiry.

---

## 8. Authentication and Authorization Rules

1. Public endpoints must not expose private user information.
2. Passenger endpoints require authentication.
3. Admin endpoints require verified ADMIN authorization.
4. Passengers may access only their own reservations, bookings, and payments.
5. User identity must be obtained from the verified authentication context.
6. Role checks must be performed on the backend.

---

## 9. API Business Rules

1. The backend is authoritative for fares and seat availability.
2. A seat must not be reserved twice for the same schedule.
3. Multiple-seat reservation must be all-or-nothing.
4. A reservation is valid only while ACTIVE and before its expiry timestamp.
5. The MVP reservation hold duration is fixed at 10 minutes.
6. The backend must reject expired reservation confirmation.
7. Expired reservations must release their seats safely.
8. Payment confirmation must be idempotent.
9. A booking is CONFIRMED only after successful payment and valid reservation verification.
10. Failed payment must not incorrectly confirm a booking.
11. A passenger must not access another passenger's data.
12. Admin operations require server-side role verification.

---

## 10. Use Case Acceptance Criteria

| ID | Use Case | Acceptance Criteria |
|---|---|---|
| AC-01 | Registration | A valid passenger can register successfully. |
| AC-02 | Duplicate Registration | Duplicate email registration is rejected. |
| AC-03 | Authentication | A registered passenger can log in and log out. |
| AC-04 | Train Search | Search returns matching schedules for the selected stations and date. |
| AC-05 | Train Details | Passenger can view schedule and fare details. |
| AC-06 | Seat Availability | Seat status is returned for a selected schedule. |
| AC-07 | Seat Reservation | Available seats can be reserved successfully. |
| AC-08 | Concurrent Reservation | The same seat cannot be held by multiple active reservations. |
| AC-09 | Reservation Expiry | A reservation receives an expiry timestamp exactly 10 minutes after successful creation. |
| AC-10 | Expired Reservation | An expired reservation cannot be used for booking confirmation. |
| AC-11 | Seat Release | Seats held by an expired reservation are safely returned to AVAILABLE. |
| AC-12 | Pending Booking | A valid reservation can create a pending booking. |
| AC-13 | Successful Payment | Successful simulated payment confirms a valid booking. |
| AC-14 | Failed Payment | Failed simulated payment does not confirm a booking. |
| AC-15 | Payment Retry | Repeated requests do not create duplicate confirmation effects. |
| AC-16 | Booking History | Passenger can view their own bookings. |
| AC-17 | Booking Privacy | Passenger cannot access another passenger's booking. |
| AC-18 | Admin Authorization | Only authorized administrators can manage railway data. |

---

## 11. Security and Reliability Considerations

- Validate all request bodies, parameters, and query strings.
- Apply rate limiting to sensitive endpoints.
- Use safe error messages.
- Avoid logging passwords, tokens, and sensitive passenger information.
- Use idempotency controls for payment confirmation.
- Use atomic database operations for seat reservation.
- Use transactions where required and supported.
- Enforce reservation expiry independently of frontend behavior.
- Use HTTPS in production.

---

## 12. Future API Extensions

The following are outside the MVP:

- Real payment gateway integration.
- Email and SMS notifications.
- QR ticket verification.
- Automated refund processing.
- Authorized official railway data integration.
- Advanced journey segment seat allocation.

---

## 13. Approval

| Item | Status |
|---|---|
| Endpoint design | Reviewed |
| Request and response structure | Reviewed |
| Security rules | Reviewed |
| Use case acceptance criteria | Reviewed |
| Reservation hold duration | Finalized: 10 Minutes |