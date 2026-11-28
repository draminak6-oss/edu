# Architecture

## Status and decisions

This is the Phase 1 target architecture, not a description of implemented services. The repository was observed to have size zero and no tracked files. The GitHub API metadata reports `main` as the default branch. The current Codespaces filesystem/runtime cannot be inspected through the repository API; verify it when Phase 2 work begins.

### Proposed application boundaries

- **Web client:** React + Vite single-page application. Feature folders own page-level UI and client workflows; shared components/design tokens remain in common directories.
- **Identity and data:** Supabase Auth and PostgreSQL. Browser clients use only the publishable/anon key and authenticated user context; RLS governs data access.
- **Trusted operations:** Netlify Functions using Node.js. Functions authenticate the request, validate inputs, authorize against trusted data, and perform sensitive operations. Supabase service-role credentials, if needed, remain function-only and are never placed in `VITE_*` variables.
- **File delivery:** Supabase Storage private buckets; a backend authorization check precedes short-lived signed URL creation.
- **Deployment:** Netlify builds Vite output to `dist`, deploys functions from `netlify/functions`, and applies SPA fallback routing.

The browser may make direct Supabase requests for operations safely protected by RLS. Sensitive actions such as access-code redemption/generation, administrative changes, and signed-file issuance must use a trusted backend flow or carefully constrained database RPC with explicit authorization and transaction semantics.

## Proposed directory structure

```text
.
├── .github/                 # CI workflows and contribution guidance
├── public/                  # Static assets only
├── src/
│   ├── app/                 # App providers, router, route boundaries
│   ├── assets/
│   ├── components/
│   │   ├── ui/              # Reusable accessible controls
│   │   ├── layout/
│   │   ├── navigation/
│   │   └── feedback/
│   ├── features/
│   │   ├── auth/ students/ curriculum/ subjects/ lessons/
│   │   ├── exercises/ quizzes/ access-codes/ devices/ progress/ admin/
│   ├── hooks/
│   ├── lib/                 # Supabase client, i18n, query client
│   ├── locales/{ar,fr,en}/
│   ├── services/            # Typed/validated API adapters
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── netlify/functions/       # Domain-oriented serverless functions
├── supabase/
│   ├── migrations/          # Ordered SQL migrations (schema + RLS)
│   └── seed.sql             # Non-production development fixtures only
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/                 # Playwright, when configured
├── docs/
├── .env.example
├── .gitignore
├── netlify.toml
├── package.json
└── README.md
```

Keep the structure proportionate: use feature directories where they create clear boundaries, avoid empty boilerplate folders, and do not put the application in one component.

## Dependency plan

Requested frontend dependencies: React, Vite, JavaScript, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, i18next, react-i18next, Lucide React. Expected test dependencies: Vitest, React Testing Library, and optionally Playwright. Backend uses Netlify Functions and the Supabase JS client. Confirm Node runtime and mutually compatible stable versions during Phase 2 and commit the package lockfile. Avoid adding large UI or state libraries without a concrete need.

## Environment variables

Exact names should be standardized in Phase 2. Expected categories:

| Variable | Runtime | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Browser build | Supabase project URL (public identifier) |
| `VITE_SUPABASE_ANON_KEY` | Browser build | Supabase publishable/anon key; safe only with correct RLS |
| `SUPABASE_URL` | Netlify Functions | Server-side Supabase project URL |
| `SUPABASE_ANON_KEY` | Netlify Functions | Server-side anon key where needed |
| `SUPABASE_SERVICE_ROLE_KEY` | Netlify Functions only | Privileged server operations only; never expose or log |
| `ALLOWED_ORIGIN` | Functions (if needed) | CORS origin policy for deployed app |
| `RATE_LIMIT_*` | Functions (if needed) | Limits/storage configuration; choose compatible provider during implementation |

Do not invent values. `.env.example` must use empty or clearly fake placeholders. Public build variables are bundled into client assets and must never contain service credentials. Netlify/Supabase project identifiers and secrets are supplied by the project owner at setup/deployment.

## Data and request flow

1. Client loads public published content through queries constrained by RLS.
2. Authenticated calls carry the Supabase access token; functions validate it with Supabase and derive the user identity server-side.
3. Functions validate request shape (Zod), apply authorization/rate limits, execute the smallest necessary operation, and return a consistent safe response.
4. Sensitive multi-row changes use database transactions/RPCs with explicit checks and unique constraints rather than client-side read-then-write logic.
5. Private file access is authorized per user and lesson before a short-lived URL is returned.

## Risks and mitigations

- **Unverified curriculum:** block production publishing until source and review metadata are available.
- **RLS gaps or privilege escalation:** test as anonymous, student, editor, and administrator; review migrations and function authorization.
- **Access-code races/brute force:** high-entropy codes, cryptographic hash, transaction/atomic claim, request limits, generic errors, and audit events.
- **Service role leakage:** server-only environment variables, secret scanning, no sensitive logs, and deployment review.
- **Supabase/Netlify runtime mismatch:** verify versions and function runtime in a minimal scaffold before adding product features.
- **Translation drift and RTL defects:** locale-specific review, direction set from active locale, and RTL/browser tests.
- **Slow networks and embedded media:** lazy-load embeds, show fallbacks, paginate, and do not promise offline YouTube playback.
- **External configuration:** document required accounts/settings; do not fabricate credentials or claim a connection before testing.
