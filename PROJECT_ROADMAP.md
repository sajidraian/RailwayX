# RailwayX — AI Agent Instructions

## 1. Project Overview

RailwayX is an independent educational railway ticket booking application inspired by passenger needs in Bangladesh.

The project aims to demonstrate a modern railway ticket booking workflow, including train search, seat reservation, booking management, simulated payments, and administrative railway data management.

RailwayX is not an official Bangladesh Railway application and must not be presented as one.

### 1.1 Project Objectives

- Build a functional MVP-first railway booking application.
- Maintain a clear separation between frontend and backend.
- Implement reliable seat reservation and booking logic.
- Follow secure authentication and authorization practices.
- Maintain database consistency.
- Build a responsive and accessible user interface.
- Keep the codebase modular, maintainable, and extensible.

## 2. Approved Technology Stack

Agents must follow the approved technology stack.

| Layer | Technology |
|---|---|
| Frontend Framework | Next.js |
| Frontend Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | ShadCN UI |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Backend Language | TypeScript |
| Database | MongoDB |
| Version Control | Git |
| Repository Hosting | GitHub |

### Rules

- Do not introduce a replacement framework without approval.
- Do not introduce unnecessary libraries.
- Prefer existing dependencies and reusable components.
- Maintain TypeScript type safety.
- Follow the existing project configuration.

## 3. Approved Architecture

RailwayX follows a separate frontend and backend architecture.

### 3.1 Frontend

The frontend is responsible for:

- User interface rendering.
- Navigation and routing.
- Form handling.
- Client-side validation for usability.
- API communication.
- Loading, error, empty, and success states.

### 3.2 Backend

The backend is responsible for:

- Authentication and authorization.
- Business logic.
- Input validation.
- Train and schedule management.
- Fare calculation.
- Seat availability.
- Reservation processing.
- Booking management.
- Payment simulation.
- Database operations.

### 3.3 Database

MongoDB is the primary database.

The backend must be the only application layer that directly accesses the database.

### Architecture Restrictions

- Never connect the frontend directly to MongoDB.
- Never place business-critical logic exclusively in the frontend.
- Never bypass backend validation.
- Do not introduce microservices for the MVP.
- Maintain the approved modular monolith backend architecture.

## 4. Documentation-First Development

Before implementing a feature, agents must review the relevant project documentation.

The existing documentation directory is:

```text
docs/
├── 01-problem-discovery.md
├── 02-project-brief.md
├── 03-srs.md
├── 04-feasibility-study.md
├── 05-project-scope.md
├── 06-user-journey.md
├── 07-system-architecture.md
├── 08-database-design.md
├── 09-api-documentation.md
├── 10-business-rules.md
└── images/
```

Additional root-level project documents:

- `PROJECT_ROADMAP.md`
- `AGENTS.md`

### Documentation Rules

- Treat approved documentation as the primary source of project requirements.
- Do not silently contradict documented requirements.
- Update relevant documentation when an approved feature changes.
- Do not create duplicate documentation files unnecessarily.
- Do not modify the existing `docs/` structure without project-owner approval.
- Clearly identify assumptions and unresolved decisions.

## 5. Project Structure Guidelines

The intended application structure separates frontend and backend.

```text
RailwayX/
├── client/
│   ├── src/
│   ├── public/
│   └── ...
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── app.ts
│   └── ...
│
├── docs/
├── design/
├── .agents/
├── PROJECT_ROADMAP.md
├── AGENTS.md
└── README.md
```

This is the intended logical structure. Follow the actual repository structure if implementation has already established a different approved arrangement.

Do not reorganize existing folders without approval.

## 6. Coding Standards

### 6.1 General Standards

- Write clean, readable, maintainable code.
- Use meaningful variable, function, and file names.
- Avoid unnecessary code duplication.
- Keep functions focused on a single responsibility.
- Use reusable components and services.
- Avoid overly complicated abstractions.
- Remove unused imports and dead code.
- Handle errors explicitly.

### 6.2 TypeScript Standards

- Prefer explicit types and interfaces.
- Avoid `any` unless genuinely necessary.
- Validate external input at runtime.
- Do not assume API responses are always valid.
- Maintain consistent naming conventions.

### 6.3 Frontend Standards

- Use reusable React components.
- Prefer server components when client-side interaction is unnecessary.
- Use client components only when required.
- Keep API communication separate from UI components where practical.
- Use ShadCN UI components consistently.
- Maintain responsive layouts.
- Provide accessible labels and keyboard-friendly interactions.

### 6.4 Backend Standards

- Keep routes, controllers, services, models, and validation responsibilities organized.
- Keep business logic in appropriate service modules.
- Use centralized error handling.
- Validate request parameters, body, and query values.
- Avoid exposing internal database details unnecessarily.
- Use consistent API response formats.

## 7. Database Integrity Rules

The approved database design defines the core collections:

1. users
2. stations
3. trains
4. routes
5. schedules
6. coaches
7. journeySeats
8. fares
9. reservations
10. bookings
11. payments

### Mandatory Rules

- Preserve documented collection responsibilities.
- Use proper references between related documents.
- Enforce required unique indexes.
- Validate data before database writes.
- Do not store plain-text passwords.
- Do not expose sensitive user information.
- Keep journey-specific seat availability separate from static coach seat layouts.
- Maintain consistency between reservations, bookings, payments, and journey seats.

### Critical Seat Integrity

- A seat must not be allocated to multiple passengers for the same journey.
- Use atomic database operations for seat reservation.
- Use appropriate transactions when multiple documents must be updated consistently.
- Handle concurrent reservation attempts safely.
- Never rely exclusively on frontend seat availability.
- Verify reservation ownership and expiration on the backend.

## 8. API Integrity Rules

- Follow the documented `/api/v1` base path.
- Follow existing endpoint conventions.
- Use consistent JSON responses.
- Use appropriate HTTP status codes.
- Validate all incoming requests.
- Protect private endpoints with authentication.
- Protect administrative endpoints with authorization.
- Do not expose internal errors or secrets.
- Update API documentation when approved endpoint contracts change.

Do not create a new endpoint when an existing endpoint can reasonably support the requirement.

## 9. Authentication and Security

- Hash passwords securely before storing them.
- Never expose passwords, tokens, or secrets in API responses.
- Enforce authentication on protected routes.
- Enforce administrator authorization on every admin operation.
- Never trust a role value submitted by the frontend.
- Protect user-specific booking and reservation data.
- Validate and sanitize untrusted input.
- Use environment variables for secrets and database credentials.
- Never commit `.env` files or credentials to GitHub.
- Configure appropriate CORS and security middleware.

## 10. Booking and Payment Integrity

These are critical business operations.

### 10.1 Reservation

- Only authenticated passengers can reserve seats.
- Verify schedule and seat availability on the backend.
- Reserve multiple seats all-or-none.
- Assign an expiration time to temporary reservations.
- Release expired reservations safely.

### 10.2 Booking

- A booking must originate from a valid reservation.
- Verify that the reservation belongs to the requesting passenger.
- Create bookings with `PENDING_PAYMENT` status.
- Generate unique booking references.
- Do not confirm bookings before payment verification.

### 10.3 Payment

- The MVP uses simulated payment only.
- Validate the booking and payment state on the backend.
- Prevent repeated requests from confirming the same booking multiple times.
- Failed payment must not confirm a booking.
- Do not claim that real financial transactions or refunds are supported.

### 10.4 Cancellation

- Follow the documented cancellation eligibility rules.
- Verify booking ownership.
- Release seats only after safely completing the cancellation operation.
- Do not invent refund policies or cancellation charges.

## 11. UI/UX Guidelines

RailwayX should provide a modern, professional, trustworthy railway booking experience.

### General Principles

- Maintain a consistent design system.
- Prioritize usability and clarity.
- Use responsive layouts.
- Keep navigation predictable.
- Provide clear feedback after user actions.
- Maintain visual consistency across passenger and admin interfaces.

### Required Interface States

Every relevant page or component should consider:

- Loading state.
- Empty state.
- Error state.
- Success state.
- Disabled state.
- Validation feedback.

### Passenger Experience

Prioritize:

- Simple train search.
- Clear journey information.
- Understandable seat selection.
- Transparent fare breakdown.
- Easy booking confirmation.
- Accessible booking history and e-tickets.

### Admin Experience

Prioritize:

- Clear dashboard information.
- Structured data management.
- Safe administrative actions.
- Confirmation before destructive operations.
- Useful validation and error messages.

Follow the reusable RailwayX design skill when it is available in the repository.

## 12. Testing and Quality Assurance

Agents must test relevant changes before considering a task complete.

### Frontend Testing

- Check responsive layouts.
- Verify navigation.
- Test forms and validation.
- Test loading and error states.
- Check API integration.

### Backend Testing

- Test API success responses.
- Test validation failures.
- Test authentication and authorization.
- Test database operations.
- Test booking and reservation edge cases.

### Critical Test Scenarios

- Duplicate seat reservation attempts.
- Expired reservation handling.
- Invalid reservation ownership.
- Failed payment.
- Repeated payment requests.
- Unauthorized admin access.
- Passenger accessing another passenger's booking.
- Booking cancellation and seat release.

### Build and Validation

Run the relevant available commands, such as:

```bash
npm run lint
npm run build
npm test
```

Do not claim a test or build passed unless it was actually executed successfully.

If a command is not configured, report that clearly.

## 13. Git and GitHub Workflow

- Use meaningful commit messages.
- Keep changes focused.
- Do not commit generated files unnecessarily.
- Never commit secrets or credentials.
- Review changes before committing.
- Avoid modifying unrelated files.
- Do not force-push or rewrite shared history without approval.

Suggested commit message format:

```text
feat: add train search functionality
fix: prevent duplicate seat reservations
docs: update API documentation
refactor: improve reservation service
test: add booking validation tests
```

## 14. Change Management and Approval Rules

Agents must distinguish between routine implementation decisions and important project decisions.

### Approval Required Before

- Changing the approved technology stack.
- Changing the system architecture.
- Changing database collection responsibilities.
- Changing documented API contracts in a breaking way.
- Changing important booking or payment rules.
- Introducing real payment integration.
- Adding major MVP features.
- Removing or replacing existing functionality.
- Reorganizing the approved documentation structure.

### When Requirements Are Unclear

1. Review relevant documentation.
2. Check existing implementation.
3. Identify the missing information.
4. Avoid inventing critical business rules.
5. Ask the project owner before making significant assumptions.

Small implementation details may use sensible defaults if they do not contradict approved requirements.

## 15. MVP-First Development Policy

RailwayX must be developed incrementally.

Prioritize:

1. Project foundation.
2. Database and backend foundation.
3. Authentication and authorization.
4. Railway data management.
5. Train search.
6. Seat availability and reservation.
7. Booking and simulated payment.
8. Passenger dashboard.
9. Admin dashboard.
10. Testing and deployment.

Do not implement future-phase functionality prematurely.

Keep the initial implementation simple, stable, and maintainable.

## 16. AI Agent Task Completion Checklist

Before declaring a task complete, verify:

- [ ] Relevant documentation reviewed.
- [ ] Existing implementation inspected.
- [ ] Requirements understood.
- [ ] Approved architecture preserved.
- [ ] Business rules respected.
- [ ] Input validation implemented.
- [ ] Security and authorization considered.
- [ ] Error handling implemented.
- [ ] Relevant tests executed.
- [ ] Lint/build checks executed where applicable.
- [ ] Documentation updated if necessary.
- [ ] No secrets or unrelated changes introduced.
- [ ] Remaining limitations clearly reported.

## 17. Final Instruction

The AI agent must act as a responsible software engineering assistant for RailwayX.

The agent must prioritize:

1. Project integrity.
2. Data consistency.
3. Security.
4. Business rule correctness.
5. Maintainable implementation.
6. User experience.
7. MVP delivery.

Never sacrifice critical booking integrity or security for faster implementation.

**When uncertain about a critical requirement, ask the project owner instead of making an unsupported assumption.**