# API and Netlify Functions

## Status

No functions are implemented yet. This document establishes conventions for future endpoints. Prefer small domain-oriented functions and direct RLS-protected Supabase access for safe learner reads; do not create an endpoint for every database query.

## Function domains

Potential functions, introduced only when needed:

- `activate-code`: authenticate student, validate request, apply rate limits, call atomic redemption operation.
- `validate-access`: verify current entitlement for a requested resource without disclosing other users' data.
- `generate-codes`: admin-only batch/individual generation; return plaintext only once and never log it.
- `manage-devices` / `revoke-device`: list own active devices, register or revoke under server-validated rules.
- `get-student-progress` / `update-student-progress`: user-derived identity; validate ownership and idempotent updates.
- `get-protected-file`: verify entitlement/resource access, issue short-lived signed URL.
- `manage-lessons`, `manage-subjects`, `manage-users`, `manage-packages`: introduce only when server workflows are required; authorize each action independently.

Names are illustrative; implementation may consolidate closely related operations while retaining clear authorization boundaries.

## Request processing

For protected routes:

1. Enforce method and content type; apply a request size limit.
2. Validate Supabase access token server-side and derive actor ID from verified claims/client validation.
3. Parse and validate input using Zod; reject unknown or malformed fields where appropriate.
4. Check permissions and resource scope on the server/database. Never trust a body-supplied actor ID or role.
5. Apply rate limits to authentication-sensitive and code-related endpoints.
6. Execute a least-privilege database operation; use transaction/RPC for atomic workflows.
7. Emit audit events for sensitive changes while excluding secrets and unnecessary personal data.
8. Return a safe, consistent response; do not leak SQL errors, code existence, hashes, tokens, or internal stack traces.

## Response convention

Success:

```json
{"data": {}, "error": null}
```

Failure:

```json
{"data": null, "error": {"code": "VALIDATION_ERROR", "message": "Request could not be processed."}}
```

Use appropriate HTTP statuses (for example 400 validation, 401 unauthenticated, 403 unauthorized, 404 unavailable, 409 conflict, 429 rate limited, 500 unexpected). Keep sensitive lookup failures indistinguishable where needed to reduce enumeration. Do not return implementation details in production errors.

## CORS and deployment

Restrict browser origins to the deployed app and local development origins. Do not use wildcard origins with credentials. Netlify Functions should use the supported Node runtime and return explicit headers. Configure function directory and SPA fallback in `netlify.toml`; verify routing does not route function requests to the SPA document.

## Testing

Test malformed payloads, missing/invalid auth, role escalation attempts, resource ownership, RLS interaction, duplicate/concurrent code redemption, rate limiting, safe errors, and signed URL expiry. Use local/test credentials only. Tests must not claim external production services were verified unless they were actually available.
