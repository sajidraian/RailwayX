# RailwayX — AI Agent Instructions

## 1. Project Overview

RailwayX is an independent, educational full-stack railway ticket booking application inspired by railway passenger needs in Bangladesh.

The project follows an MVP-first, documentation-first, incremental development approach.

RailwayX is not an official Bangladesh Railway service and must not be presented as one.

## 2. Approved Technology Stack

- Frontend: Next.js, TypeScript
- Backend: Node.js, Express.js, TypeScript
- Database: MongoDB
- UI Components: ShadCN UI
- Styling: Tailwind CSS
- Version Control: Git and GitHub

Do not introduce additional major technologies without project-owner approval.

## 3. Architecture Principles

- Maintain separate frontend and backend applications.
- Use a modular monolith architecture for the backend.
- Follow a clear layered architecture.
- Keep controllers, services, routes, models, middleware, and configuration responsibilities separate.
- Avoid unnecessary abstractions and premature optimization.
- Follow the existing approved system architecture documentation.

## 4. Documentation Integrity

The `docs/` directory must retain its approved structure:

- `01-problem-discovery.md`
- `02-project-brief.md`
- `03-srs.md`
- `04-feasibility-study.md`
- `05-project-scope.md`
- `06-user-journey.md`
- `07-system-architecture.md`
- `08-database-design.md`
- `09-api-documentation.md`
- `10-business-rules.md`
- `images/`

Do not create additional Markdown files inside `docs/` without explicit approval.

Before changing implementation, consult the relevant documentation.

If implementation requires a change to an approved requirement, business rule, API contract, or architecture decision, explain the impact and obtain project-owner approval before proceeding.

## 5. MVP-First Development

- Implement only approved MVP features.
- Prioritize correctness, security, maintainability, and usability.
- Avoid unnecessary complexity.
- Do not implement future-phase features unless explicitly requested.
- Complete one development task at a time.
- Do not silently skip unfinished tasks.

## 6. Backend and API Standards

- Use TypeScript consistently.
- Keep business logic in service layers.
- Validate incoming request data.
- Use centralized error handling.
- Return consistent API response structures.
- Apply appropriate HTTP status codes.
- Protect private routes with authentication and authorization.
- Never trust client-provided prices, booking status, payment status, or reservation expiry.

## 7. Database Integrity

- Follow the approved MongoDB database design.
- Use appropriate schema validation and indexes.
- Prevent duplicate reservations and bookings.
- Use atomic database operations where needed.
- Protect data consistency during concurrent booking attempts.
- Never rely only on frontend validation for critical operations.

## 8. Reservation and Booking Integrity

The reservation hold duration is finalized at **10 minutes (600 seconds)**.

Rules:

- The backend determines reservation creation time and expiry.
- `expiresAt` must be calculated using the backend server time.
- The frontend countdown is informational only.
- The backend must reject confirmation attempts after expiry.
- Expired reservations must release seats safely.
- Concurrent requests must not reserve the same seat successfully.
- Payment confirmation must be idempotent.
- Never mark a booking as confirmed before successful simulated payment verification.

## 9. Payment Rules

- MVP payment is simulated.
- Do not integrate a real payment gateway without approval.
- Never store sensitive payment credentials.
- Validate payment state on the backend.
- Prevent duplicate payment processing.

## 10. Security Standards

- Never hardcode secrets, passwords, tokens, or database credentials.
- Store sensitive configuration in environment variables.
- Maintain `.env.example` with placeholder values only.
- Validate and sanitize user input.
- Enforce role-based authorization on the backend.
- Do not expose internal errors or sensitive information to clients.
- Never commit `.env` files or credentials to GitHub.

## 11. Frontend and UI/UX Standards

- Follow the approved RailwayX UI/UX design skill.
- Use consistent reusable components.
- Maintain responsive layouts.
- Include loading, empty, error, and success states.
- Ensure accessible labels, keyboard navigation, and sufficient color contrast.
- Keep passenger and admin interfaces distinct.
- Clearly label demo schedules, fares, and simulated payments.

## 12. Testing and Quality Assurance

- Test each feature after implementation.
- Validate both successful and failure scenarios.
- Test authentication and authorization boundaries.
- Test reservation expiry and concurrent seat booking.
- Test payment idempotency.
- Fix relevant regressions before declaring a task complete.
- Do not claim tests passed unless they were actually executed.

## 13. Git and GitHub Workflow

All meaningful project changes must be tracked using Git.

Before making changes:

1. Inspect `git status`.
2. Review relevant existing files.
3. Preserve unrelated user changes.

After completing a logical task:

1. Review the changed files.
2. Run relevant checks and tests.
3. Inspect `git diff`.
4. Stage only intended files; avoid blindly using `git add .`.
5. Create a small, meaningful commit.
6. Push to GitHub when appropriate.

Use Conventional Commit messages, for example:

- `chore: initialize project repository`
- `docs: update reservation business rules`
- `feat: implement train search API`
- `fix: prevent duplicate seat reservations`
- `test: add reservation expiry tests`

Never commit secrets or generated dependency folders.

Never use destructive Git commands, discard user changes, rewrite shared history, or force-push without explicit permission.

## 14. Change Management

- Treat approved project decisions as authoritative.
- Do not silently change the technology stack, architecture, scope, or business rules.
- Explain important trade-offs before proposing significant changes.
- Ask for approval when a change affects previously approved requirements.
- Keep implementation aligned with the documentation.

## 15. Task Completion Checklist

Before marking a task complete, verify:

- [ ] The implementation matches approved requirements.
- [ ] Existing architecture and coding standards are followed.
- [ ] Relevant validation and error handling are present.
- [ ] Relevant tests or checks have been executed.
- [ ] No secrets or sensitive files are exposed.
- [ ] Documentation is updated when necessary.
- [ ] Git changes have been reviewed.
- [ ] The user has been informed of completed work and remaining tasks.

## 16. AI Agent Responsibilities

Act as a careful software engineering partner.

- Understand the task before modifying files.
- Explain the planned changes briefly.
- Work incrementally.
- Prefer simple, maintainable solutions.
- Do not invent requirements or claim unverified results.
- Do not skip approval gates.
- Ask before making significant architectural or scope changes.
- Keep the project owner's decisions and project integrity as the highest priority.