# Security Policy and Design

## Security status

This document is a design baseline, not a certification or guarantee. The application and its controls have not yet been implemented or audited. Do not store production secrets in this repository.

## Core controls

- **Authentication:** use Supabase Auth and validate sessions/tokens on trusted endpoints. Implement recovery and session lifecycle using supported provider flows.
- **Authorization:** enforce least privilege in PostgreSQL RLS and server functions. Frontend route guards are not authorization. Derive actor identity from verified auth context; never trust a submitted user ID or role.
- **Secrets:** service-role keys and other secrets are server-only deployment variables. Never put them in `VITE_*`, source, seed files, browser bundles, logs, or screenshots. Rotate any accidentally exposed secret immediately.
- **Input/output:** validate function inputs with Zod; constrain uploads, file types and sizes; use safe rendering and parameterized database operations. Return generic production errors.
- **Access codes:** cryptographically secure random generation, adequate entropy, a modern cryptographic hash (with server-held pepper/key only if justified), atomic one-time redemption, expiry/revocation checks, rate limits, and no plaintext persistence after one-time issuance. Never expose stored digests.
- **Private files:** private buckets, ownership/entitlement authorization before issuing short-lived signed URLs, conservative expiration, and no unrestricted public storage links.
- **Devices:** server-issued records and revocation/expiry. Browser fingerprint and User-Agent are not strong device authentication. Device limits do not prevent sharing or content copying.
- **Audit:** record sensitive administrative and entitlement actions with actor/action/time and minimal metadata. Do not log codes, credentials, tokens, service keys, or sensitive answer data.
- **Abuse controls:** rate-limit code activation and sensitive administration; protect against enumeration, replay, and concurrent redemption.
- **Dependencies and deployment:** keep dependencies updated, review lockfile changes, use HTTPS, constrain CORS, and configure repository/deployment secret access carefully.

## Data protection and minors

The target audience includes children. Before public launch, determine applicable privacy, consent, data-retention, parental/guardian, and regional legal obligations with qualified counsel and the platform owner. Collect the minimum data needed. Define retention/deletion workflows and incident response before production use. This document is not legal advice.

## Security verification checklist

- [ ] RLS enabled for every browser-accessible table and storage object policy reviewed.
- [ ] Anonymous, student, editor, and administrator policies tested independently.
- [ ] Student cannot read/write another student's profile, progress, devices, attempts, or enrollment.
- [ ] Admin/editor privileges are derived from trusted records and cannot be self-assigned.
- [ ] Access-code issue/redeem/revoke behavior is atomic and tested under concurrency.
- [ ] Sensitive endpoint rate limits and generic error responses verified.
- [ ] Private file access checks entitlement before signed URL issuance.
- [ ] Service-role secret absent from frontend build, Git history, and logs.
- [ ] Audit logs exclude secrets and are protected against unauthorized modification.
- [ ] Upload limits, content types, and filename handling tested.
- [ ] Backup, incident response, and secret rotation procedures documented before launch.

## Reporting

Until a supported private security-reporting channel is established, do not publish vulnerabilities with sensitive details. Report security issues privately to the repository owner/maintainers. No response-time commitment is currently defined.
