# Database Design and Migration Strategy

## Status

No schema or migrations exist yet. This document proposes a normalized PostgreSQL design to be implemented and refined through ordered SQL migrations. Production curriculum data is not included; it must be sourced and reviewed before publishing.

## Modeling principles

- UUID primary keys for application entities; foreign keys and appropriate uniqueness constraints.
- `created_at` and `updated_at` timestamps where applicable; explicit publication/review status and `published_at` for content.
- Curriculum entities are scoped to a curriculum version so subjects/branches are not assumed stable across years.
- Optional branch association supports years/streams that do not have a branch.
- Educational content language and UI language preference are separate.
- Soft archive/deactivation is preferred when history matters; deletion rules are explicit and use restrictive/cascading constraints deliberately.
- Index foreign keys and common lookup/filter columns; validate with query plans before adding speculative indexes.

## Proposed entities

### Identity and roles

- `profiles`: references `auth.users`, display/profile fields, locale preference, account state, timestamps.
- `roles` and a user-role assignment relation: controlled role values and assignments. Do not treat user-editable profile fields as authority.

### Curriculum and content

- `curriculum_versions`: title/code, academic effective dates/years, source provenance, review status, publication/archival metadata.
- `educational_levels` (stages), `school_years`, `branches`, `subjects`, `units`, `lessons`: version-aware relationships and ordering. Enforce appropriate uniqueness within parent scope.
- `translations`: locale, entity/field references or a well-defined content translation model, review/publication status, reviewer metadata. Avoid unsafe polymorphic references unless integrity is maintained explicitly.
- `lesson_videos`: lesson, YouTube video ID/URL, title, teacher attribution, description, language, order, primary flag, publication status.
- `lesson_summaries`: lesson, locale, text/file metadata and publication status. Storage objects remain private.
- `exercises`, `exercise_solutions`, `quizzes`, `quiz_questions`: content, type, difficulty, grading/review mode, ordering, explanation, publication/access rules. Sensitive expected answers must not be exposed through unrestricted learner queries.

### Entitlement and learning

- `access_packages`: configurable duration and device limit, status, display metadata. Pricing/payment state is separate from entitlement; no fake payment confirmation.
- `access_codes`: package reference, unique cryptographic digest, lifecycle status, validity/revocation metadata. Plaintext is returned once at generation, not persisted.
- `code_redemptions`: code/user/enrollment references and immutable activation facts; unique constraints prevent repeat use.
- `enrollments`: user/package and effective start/end dates, status, origin/redemption reference.
- `devices`: user-scoped server-issued device/session identifier, activity and revocation/expiry timestamps. Avoid fingerprinting as strong authentication.
- `lesson_progress`, `favorites`, `quiz_attempts`: user-owned records with uniqueness/idempotency rules and indexes for dashboard queries.
- `notifications`: recipient, content/reference, read state, timestamps.

### Administration and configuration

- `site_settings`: allowlisted editable settings; do not store secrets here.
- `audit_logs`: actor, action, entity reference, timestamp, and carefully minimized metadata. Never include plaintext codes, passwords, tokens, or service credentials.

## Security and RLS

Enable RLS on every table reachable by the client. Define policies by access class:

- Public/anonymous: only explicitly published public records and fields.
- Student: own profile, own progress/favorites/attempts/enrollments/devices only; lesson access gated by entitlement where required.
- Editor: scoped content authoring permissions; no user entitlement or secret access unless separately granted.
- Administrator: explicit admin-only policy/function access, with trusted role assignment and audit trail.
- Sensitive answer keys and access-code digests: never exposed via broad client-readable policies. Provide narrowly scoped server operations or safe views/RPCs.

RLS policies must derive identity from `auth.uid()` and trusted role assignments. A client-supplied user ID or role is never authoritative. Test policies using real Supabase local/test users for anonymous, student, editor, and administrator cases. Include policies in migrations and review policy changes as security-sensitive code.

## Atomic access-code activation

Implement redemption as a transaction, preferably a narrowly scoped database function called by an authenticated server endpoint. It must lock or conditionally claim the eligible code, verify status/time/package, create enrollment and redemption records, and change code status in one transaction. Enforce uniqueness so concurrent requests cannot activate the same code twice. Return a generic safe response to clients and log only non-secret identifiers/results.

## Migration and seed policy

- Every schema, index, function, trigger, and RLS change is an ordered SQL file under `supabase/migrations/`.
- Migrations must be repeatable in the supported migration workflow and reviewed before deployment.
- `seed.sql` may contain only clearly labeled development fixtures; do not put fabricated official curriculum data in production seeds.
- Do not use manual undocumented dashboard changes. Record any unavoidable operational setting outside the schema in deployment docs.
- Test clean database setup, migration upgrades, constraints, and RLS behavior.

## Open design questions for implementation

- Whether curriculum translations use normalized localized tables or a translation relation per entity type.
- Exact role assignment model and whether editors are scoped to curriculum/content domains.
- Whether packages/enrollment history needs an explicit order/payment ledger when a legitimate payment provider is selected.
- Retention, deletion, and privacy requirements for minors and quiz/activity history. Resolve with qualified legal/product review before launch.
