# Development Plan

## Phase 1 — Analysis and documentation (current)

**Deliverables:** repository assessment, product scope, architecture proposal, database/API/security design, risk and environment-variable inventory, phased plan. **Gate:** review this plan and confirm the project direction. No application code is introduced in this phase.

Repository assessment: GitHub repository `draminak6-oss/edu` exists, is public, reports `main` as default, and has size 0/no tracked files. Root contents could not be retrieved via the contents API (consistent with an empty repository). This interface cannot inspect a live Codespaces filesystem or run commands; verify that environment at Phase 2 start.

## Phase 2 — Repository initialization and React/Vite setup

Create a minimal, working Vite/React scaffold, dependency lockfile, environment example, ignore rules, Netlify SPA/function configuration, and basic test/lint scripts. Verify Node compatibility and commands in Codespaces. **Gate:** clean install, build, and initial tests pass; no secrets or fake integrations.

## Phase 3 — Design system and reusable components

Establish tokens for the requested palette, spacing, typography, focus/contrast, and responsive behaviors. Add accessible primitives and feedback states. **Gate:** component tests and keyboard/mobile checks for core primitives.

## Phase 4 — Public website

Implement public pages and navigation, with editable placeholder brand identity and no fabricated metrics/testimonials. **Gate:** all links and forms have real behavior or are clearly unavailable; responsive and accessibility checks.

## Phase 5 — Curriculum navigation

Build data-driven hierarchy selection and empty/loading/error states using a service boundary. No fabricated official curriculum. **Gate:** navigation responds to versioned fixtures clearly marked as non-production or verified source data.

## Phase 6 — Supabase database and migrations

Implement schema, indexes, constraints, RLS, storage policies, and safe development fixtures as migrations. **Gate:** clean migration run and role-based policy tests; database changes documented.

## Phase 7 — Authentication and roles

Integrate Supabase Auth, profile preferences, session handling, recovery, protected UI, and trusted permission model. **Gate:** auth workflows and attempts to escalate privileges tested. Requires user-provided Supabase configuration.

## Phase 8 — Access code system

Packages, secure code issuance, atomic redemption, enrollment, revocation/history, rate limiting, and admin CSV issuance workflow. **Gate:** concurrency, invalid/expired/revoked/duplicate cases tested. No payment confirmation without a real verified payment provider.

## Phase 9 — Educational content system

Lesson/video/resource management, YouTube embeds and original links, private storage authorization, translation review lifecycle. **Gate:** unavailable video and unauthorized file flows verified.

## Phase 10 — Student dashboard

Personalized authorized content, progress, recent activity, saved lessons, and responsive subject cards. **Gate:** cross-user access tests and progress persistence verified.

## Phase 11 — Administration dashboard

Curriculum/content/user/package/device management, preview/publish lifecycle, audit logging, and server authorization. **Gate:** role and scope tests for every sensitive operation.

## Phase 12 — Exercises and quizzes

Supported question types, grading/review modes, explanations, attempts, and retry flow. **Gate:** scoring, manually reviewed answers, answer-key protection, and attempt isolation tested.

## Phase 13 — Multilingual support

Complete interface translations, language persistence, independent educational content locale, and RTL/LTR layout. **Gate:** language switching, validation/notifications, and Arabic layout tests. Unreviewed translations remain unpublished.

## Phase 14 — Performance improvements

Measure bundle and real critical routes; lazy load media, paginate, cache safely, optimize fonts/images, and improve weak-network states. **Gate:** documented performance measurements; no offline claim for YouTube.

## Phase 15 — Security and automated testing

Expand unit, integration, RLS, API, and practical Playwright coverage. Conduct dependency/config review and document unresolved risks. **Gate:** critical security scenarios pass; no claim of external audit unless performed.

## Phase 16 — Netlify deployment preparation

Finalize `netlify.toml`, environment variable setup, Supabase configuration instructions, migration/deployment runbook, and GitHub integration instructions. **Gate:** deploy only with owner-provided accounts/configuration and verify a staging environment before production.

## Working agreement and phase reporting

At each phase boundary: explain implemented scope, enumerate changed files, run relevant application/tests when environment permits, fix failures, update docs, and list remaining work. Pause for approval before starting the next major phase. Never state that code was run, tests passed, services connected, or deployment succeeded without actual verification. This response completes Phase 1 documentation only and does not begin Phase 2.
