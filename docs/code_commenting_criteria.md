# Code Commenting Criteria

This backend uses the same comment discipline as other Fortex backends.

## Required Rules

- Public controller, service, and repository methods need a purpose comment.
- Every public method comment should include `@param` and `@returns`.
- Comments should explain workflow intent, not obvious syntax.
- Multi-field request and response shapes should use named DTOs instead of anonymous objects when practical.

## Layer Guidance

- Controllers should describe the endpoint and response payload.
- Services should describe business rules, side effects, and ownership checks.
- Repositories should describe persistence intent and returned record shape.

## What To Avoid

- Repeating the code line-by-line
- Comments for trivial assignments
- Speculative comments for features that do not exist
