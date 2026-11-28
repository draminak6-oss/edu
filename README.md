# EDU Platform

## Phase 2 status

This branch contains a minimal React/Vite foundation. It is not yet a complete application and must not be represented as one.

## Requirements

- Node.js 20 or newer is recommended for Vite 7.
- npm 10 or newer is recommended.

## Local commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```

Local credentials are not required for the foundation. Supabase and Netlify integration begin in later phases.

## Environment

Copy `.env.example` to `.env.local` only when external configuration is needed. Never commit secrets.

## Test scope

The Phase 2 component test verifies only that the temporary foundation page renders. It does not test authentication, Supabase, or production features.
