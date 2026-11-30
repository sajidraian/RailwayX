# RailwayX
## Requirement Analysis: Users, Features, and Scope

**Project Name:** RailwayX  
**Project Type:** Independent Railway Ticket Booking Web Application  
**Development Approach:** MVP-First

---

# 1. User Identification

RailwayX will have two primary user categories.

## 1.1 Passenger

A Passenger is a registered user who uses the application to search for trains and book tickets.

**Responsibilities:**
- Create an account and log in.
- Search trains by source, destination, and journey date.
- View train schedules and fares.
- Check seat availability.
- Select available seats.
- Make a booking using simulated payment.
- View and manage bookings.
- Access confirmed e-tickets.
- Cancel eligible bookings.

## 1.2 Administrator

An Administrator manages the railway-related information and monitors the application.

**Responsibilities:**
- Access the admin dashboard.
- Manage station information.
- Manage train information.
- Manage routes and schedules.
- Manage seat and coach information.
- Manage ticket fares.
- Monitor passenger bookings.

Admin access must be protected through server-side authorization.

---

# 2. Feature Identification

## 2.1 Passenger Features

| Feature ID | Feature | Description |
|---|---|---|
| PF-01 | Registration | Create a passenger account |
| PF-02 | Login & Logout | Secure account access |
| PF-03 | Train Search | Search by source, destination, and date |
| PF-04 | Train Details | View train and journey information |
| PF-05 | Fare Information | View class-based demo fares |
| PF-06 | Seat Availability | Check available seats |
| PF-07 | Seat Selection | Select preferred available seats |
| PF-08 | Temporary Reservation | Temporarily hold selected seats |
| PF-09 | Booking Summary | Review journey and fare details |
| PF-10 | Simulated Payment | Complete a demo payment |
| PF-11 | Booking Confirmation | Receive booking confirmation |
| PF-12 | E-Ticket | View confirmed ticket information |
| PF-13 | Booking History | View previous and current bookings |
| PF-14 | Cancellation | Cancel eligible bookings |

## 2.2 Administrator Features

| Feature ID | Feature | Description |
|---|---|---|
| AF-01 | Admin Login | Secure administrator access |
| AF-02 | Dashboard | View application overview |
| AF-03 | Station Management | Create, update, and manage stations |
| AF-04 | Train Management | Manage train information |
| AF-05 | Route Management | Manage train routes |
| AF-06 | Schedule Management | Manage demo train schedules |
| AF-07 | Coach & Seat Management | Manage coach and seat information |
| AF-08 | Fare Management | Manage ticket fares |
| AF-09 | Booking Monitoring | View and monitor bookings |

---

# 3. Project Scope

## 3.1 In-Scope Features (MVP)

The following features will be included in the first version:

**Passenger Module**
- Registration and authentication
- Train search
- Train and schedule information
- Class-based fare display
- Seat availability and selection
- Temporary seat reservation
- Simulated payment
- Booking confirmation
- E-ticket viewing
- Booking history
- Basic cancellation

**Administrator Module**
- Secure admin access
- Admin dashboard
- Station management
- Train management
- Route management
- Schedule management
- Coach and seat management
- Fare management
- Booking monitoring

**Data Management**
- Realistic demo railway data
- Application-owned MongoDB database
- Admin-managed train, station, route, schedule, and fare information

## 3.2 Out-of-Scope Features

The following features will not be included in the initial MVP:

- Real payment gateway integration
- Official Bangladesh Railway API integration
- Live train tracking
- SMS and email notifications
- Automated real-money refunds
- QR-code ticket verification
- Native Android or iOS application
- Advanced analytics and reporting
- Railway staff and operational management

These features may be considered in future versions.

---

# 4. User Access Summary

| Functionality | Passenger | Administrator |
|---|---|---|
| Register | Yes | No |
| Login | Yes | Yes |
| Search Trains | Yes | Optional |
| View Train Details | Yes | Yes |
| Select Seats | Yes | No |
| Book Tickets | Yes | No |
| Simulated Payment | Yes | No |
| View Own Bookings | Yes | Yes, for monitoring |
| Cancel Own Booking | Yes | No in MVP |
| Manage Stations | No | Yes |
| Manage Trains | No | Yes |
| Manage Routes | No | Yes |
| Manage Schedules | No | Yes |
| Manage Fares | No | Yes |
| Monitor Bookings | No | Yes |

Access to passenger booking records by administrators is for management and monitoring purposes, subject to appropriate authorization.

---

# 5. Scope Constraints and Assumptions

1. RailwayX is an independent educational project, not an official Bangladesh Railway service.
2. All railway information will initially be realistic demo data.
3. Payment processing will be simulated.
4. Only authenticated passengers can make bookings.
5. Only authorized administrators can manage railway data.
6. The backend will control seat availability, reservation, and booking confirmation.
7. MVP development will prioritize essential booking functionality over advanced features.

---

# 6. Expected Outcome

After completing the MVP, a passenger should be able to search for a train, select an available seat, complete a simulated payment, and receive an e-ticket.

An administrator should be able to manage the railway demo data and monitor bookings.

**End of Requirement Analysis: Users, Features, and Scope**