# Request Lifecycle

1. Request enters Express and receives a request ID.
2. Audit context is initialized on `res.locals`.
3. Bearer token, if present, is decoded and attached to `res.locals.user`.
4. ACL resolves the normalized route path and HTTP verb against Redis-backed `node_acl`.
5. Controller calls the relevant service.
6. Service runs business rules and repository operations.
7. Audit logs are written for state changes.
8. Response envelope is returned.
9. Request log is written to Mongo on `finish`.

## Error Path

- business errors are thrown as typed `AppError`
- the global error handler converts them into the standard envelope
- request logging still captures the failed response
