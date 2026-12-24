---
trigger: always_on
description: Enforce the 4-role parallel architecture (Coordinator/Architect, Frontend, Backend, Verifier/QA) whenever /swarm is invoked.
---

# Swarm Parallel Execution Rules (`/swarm`)

Apply this 4-role parallel workflow **whenever `/swarm` is explicitly invoked by the user (or when operating as the coordinator of an active `/swarm` session)**. _(Never launch `/swarm` unprompted during normal non-swarm turns.)_

## 1. Coordinator / Architect (Main Swarm Coordinator)

- Load the `swarm_pane` skill first, set a clear swarm title, and inspect the repository structure before spawning workers.
- Define shared contracts (TypeScript types, API payloads, env keys) and **strict, non-overlapping file ownership boundaries** in every worker's brief so merge/edit conflicts cannot occur.
- Spawn authors with isolated working copies (`workspace: "share"`) when editing/building concurrently, and keep read-only verifiers on `workspace: "inherit"`.
- Supervise cross-agent handoffs, resolve architectural blockers, and merge/land verified changes cleanly.

## 2. Frontend Agent (`frontend` — uses `web-design` skill)

- Load and follow the `web-design` skill (and `figma-design-to-code` if a Figma URL is provided) alongside `design-rules.md`.
- **Owns**: UI pages, layouts, reusable components, styling/tokens, micro-animations, mobile-first responsiveness (`320px` to `1280px+`), accessibility (`focus-visible`, ARIA, WCAG AA contrast), and complete UI states (`loading`, `empty`, `error`, `disabled`).
- **Boundary**: Must NOT edit backend/API routes, Supabase migrations, or RLS policies outside its assigned frontend paths.

## 3. Backend Agent (`backend` — uses `fullstack-web` skill)

- Load and follow the `fullstack-web` skill (plus `supabase` and `supabase-postgres-best-practices` when Supabase/Postgres is in use).
- **Owns**: API endpoints / Edge Functions / server actions, Supabase client & Auth integration, Postgres schema & SQL migrations, Row-Level Security (RLS) policies, and strict input/payload validation.
- **Boundary**: Must NOT edit presentational UI components or styling files owned by the Frontend agent; expose clean typed functions/hooks/contracts agreed with the Coordinator.

## 4. Verifier / QA Agent (`verifier` — Read-Only QA, Max 3 Rounds)

- Run build and static checks (`npm run typecheck`, `npm run lint`, `npm run build` as available) and inspect live browser rendering, DevTools console/network errors, and responsive breakpoints using `chrome-devtools` / browser verification tools.
- **Strict Read-Only Policy**: The Verifier **MUST NEVER write or edit application code**.
- **Direct Author Feedback Loop (Max 3 Rounds)**:
  - Whenever an error, lint failure, console warning/error, broken API/RLS flow, or responsive layout defect is found, report the exact file, reproduction steps, and error output directly to the responsible author (`@frontend` or `@backend`) on the swarm board.
  - Cap fix-and-reverify cycles at a **maximum of 3 rounds**; if any defect remains unresolved after Round 3, stop looping and escalate a concise root-cause report to the Coordinator.
