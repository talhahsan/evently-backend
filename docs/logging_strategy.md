# Logging Strategy

Evently uses MongoDB exclusively for operational logs.

## Audit Logs

Collection: `audit_logs`

Fields:

- `actorId`
- `action`
- `entityType`
- `entityId`
- `before`
- `after`
- `metadata`
- timestamps

Use audit logs for:

- profile updates
- category creation
- venue creation
- event creation, update, publish, unpublish
- booking creation
- attendee check-ins

## Request Logs

Collection: `request_logs`

Fields:

- `requestId`
- `method`
- `path`
- `statusCode`
- `durationMs`
- `ip`
- `userAgent`
- `userId`
- `error`
- timestamps

Use request logs for:

- debugging failures
- tracing latency
- correlating user-reported errors with request IDs
