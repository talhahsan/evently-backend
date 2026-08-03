# Evently Architecture

Evently follows the same controller-service-repository layering used in Fortex backends like `padosi-backend`.

## Runtime Layers

- Controllers translate HTTP requests into service calls and standardized envelopes.
- Services enforce business rules, ownership checks, inventory checks, and audit-log side effects.
- Repositories own PostgreSQL or Mongo persistence details.
- Middleware handles auth, ACL checks, request IDs, request logs, and error formatting.

## Data Split

- PostgreSQL: product data only
- Redis: ACL backend, token/session helpers, short-lived cache
- MongoDB: `audit_logs` and `request_logs`

## Main Flows

- Auth flow: login -> JWT issue -> refresh token stored in Redis
- Discovery flow: public categories, venues, published events
- Organizer flow: create draft -> update -> publish -> check in attendees
- Attendee flow: browse -> book -> favorite -> review -> receive notifications

## Why Mongo Is Separate

Audit and request logging are intentionally isolated from product tables so:

- operational data can grow independently
- request noise does not pollute business queries
- audit retention can be managed separately
