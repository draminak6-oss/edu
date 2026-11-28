# Project Definition

## Purpose

EDU Platform (temporary, configurable brand) is an EdTech application for organizing reviewed, curriculum-aligned learning resources for primary, middle, and secondary students in Algeria. It is not a video hosting service. It links and embeds eligible YouTube videos and can complement them with summaries, concepts, exercises, explanations, quizzes, and progress tracking.

## Users and roles

- **Visitor:** browses public information and any explicitly public previews.
- **Student:** accesses authorized learning materials, records progress, and manages personal preferences.
- **Content editor:** drafts and maintains educational content within assigned permissions.
- **Administrator:** manages platform configuration, roles, packages, codes, and content, subject to audited authorization.

Role names are product concepts. Final authorization must be implemented and verified in database policies and trusted backend functions. UI route guards are usability controls only.

## Product boundaries

### In scope

- Public information pages and responsive navigation.
- Three interface locales: Arabic (RTL), French (LTR), and English (LTR).
- Configurable curriculum hierarchy and versioning.
- Lesson resources, YouTube embeds, protected files, exercises, quizzes, and progress.
- Supabase Auth and PostgreSQL with RLS; private Supabase Storage.
- Configurable access packages and high-entropy, hashed access-code redemption.
- Server-validated device/session records and administration workflows.
- Netlify deployment configuration and automated tests.

### Out of scope for the initial release

- Hosting or downloading third-party videos.
- Payment processing or claiming a payment has succeeded without a verified payment integration.
- Offline playback of embedded YouTube content.
- Claims that device limits prevent sharing, copying, screenshots, or recording.
- Automated publication of machine translations or unverified curriculum.
- Native mobile applications, advanced predictive analytics, and recommendation claims.

## Functional requirements

1. Curriculum selection must come from versioned data, not frontend constants. Branches are optional and curriculum structures may vary by version.
2. Lesson pages organize videos and resources into usable sections/tabs, expose original video links, and handle unavailable embeds.
3. Private files are served only after authorization, using short-lived signed URLs or equivalent server-controlled delivery.
4. Quizzes track attempts and support manual review where automatic grading is unsuitable. Complex numeric/math answers must not rely on naive string equality.
5. Access-code redemption must be atomic, rate-limited, and server-side. The database stores a cryptographic digest, never plaintext after one-time issuance.
6. Students can only view and change their own private account and progress data.
7. Language preference is independent of educational content language. Translation publication and review status are explicit.
8. Administration operations validate inputs, enforce permissions, and create audit records for sensitive changes.

## Non-functional requirements

- Accessible, responsive, low-clutter interface with readable typography and usable RTL layout.
- Resilient loading/error/empty states and efficient use on slow connections.
- Minimal frontend bundle and sensible code splitting, pagination, and caching.
- Secrets confined to deployment environment or trusted server-side runtime.
- Migrations, documented setup, and reproducible test commands accompany implementation.

## Content integrity

Before official curriculum content is loaded, record the source, source date/version, reviewer, and publication status. Do not infer official subjects, branches, or changes. Educational content and translations should have draft/review/published lifecycle metadata. Sample records, if later needed for UI development, must be clearly marked as sample and isolated from production.

## Success criteria for initial release

A student can authenticate, navigate available published curriculum data, access only authorized lessons/resources, complete a supported quiz, and see own progress. An authorized editor/admin can manage permitted content and access packages. Arabic/French/English interface switching works with RTL/LTR direction. Database policies and server endpoints are covered by tests, and deployment configuration is documented. Unimplemented integrations remain clearly identified.
