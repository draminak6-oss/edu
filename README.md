# EDU Platform

A configurable, multilingual learning platform for organizing curriculum-aligned educational resources for Algerian students. The platform is designed to combine permitted YouTube embeds with reviewed lesson materials, exercises, quizzes, and learner progress—not to host or redistribute third-party videos.

> **Project status:** Phase 1 — analysis and documentation. No application, database, authentication integration, or curriculum content has been implemented yet. This repository currently contains no tracked project files.

## Product goals

- Provide a clear, responsive learning experience in Arabic, French, and English, including correct RTL behavior for Arabic.
- Organize curriculum data dynamically by version, stage, school year, optional branch, subject, unit, lesson, and resources.
- Give learners a coherent place to access lesson resources and record progress.
- Provide content and access management with server- and database-enforced authorization.
- Keep official curriculum details editable and traceable; do not invent or publish unverified educational data.
- Prepare for GitHub, Codespaces, Supabase, and Netlify without committing credentials.

## Proposed technology

React, Vite, JavaScript, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, i18next/react-i18next, and Lucide React. Supabase provides PostgreSQL, Auth, and private Storage. Netlify hosts the static frontend and Node.js serverless functions. Vitest and React Testing Library cover unit/component behavior; Playwright is a later option for browser-level workflows.

The stack is a proposal pending Phase 2 package/runtime compatibility checks. Keep dependencies minimal and pin compatible versions through the lockfile.

## Repository documentation

- [Project scope and product requirements](docs/PROJECT.md)
- [Architecture and proposed directory structure](docs/ARCHITECTURE.md)
- [Database model and migration approach](docs/DATABASE.md)
- [API conventions and function domains](docs/API.md)
- [Security model and operational checklist](docs/SECURITY.md)
- [Phased implementation plan and acceptance gates](docs/DEVELOPMENT_PLAN.md)

## Initial setup (once Phase 2 begins)

The documented target deployment uses `npm run build`, publishes `dist`, and serves functions from `netlify/functions`. Exact commands and package versions will be verified when the app scaffold is created. Do not copy secrets into source files.

Expected environment configuration is described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Local development should use an ignored `.env` file and a committed `.env.example` containing variable names and safe placeholders only.

## Curriculum and sample content

The data model is intended to support the requested primary, middle, and secondary coverage, but actual stages, subjects, streams, and curriculum versions must be populated from verified official sources and reviewed before publication. No official curriculum claims or sample curriculum records are included in this documentation.

## Development principles

1. Work in small, reviewable phases; do not represent planned features as implemented.
2. Add every schema change as a reviewed SQL migration and test RLS behavior.
3. Enforce authorization in trusted server/database layers, not only in the UI.
4. Identify sample/demo data as non-production data.
5. Respect YouTube embedding/link rules and content owners' rights.
6. Document external configuration and test outcomes honestly.

See the development plan for the phase gate and acceptance criteria.
