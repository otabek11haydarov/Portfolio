---
name: fullstack-web
description: >-
  Architect and implement secure, typed backend APIs, Supabase integrations (Database,
  Auth, Storage, Edge Functions, Realtime), Row-Level Security (RLS) policies, schema
  migrations, and runtime input validation for fullstack web applications. Use whenever
  building or modifying API endpoints, data access layers, authentication flows,
  Supabase/Postgres schemas, RLS rules, or backend validation.
---

# Fullstack Web & Supabase Backend Skill

Use this workflow to build secure, typed, production-ready backend integrations, APIs, database schemas, RLS policies, and input validation.

---

## Step 1: Architecture, Contracts & Environment Audit

1. **Inspect existing setup**:
   - Check `package.json`, `.env.example`, existing API/Supabase client modules (`src/lib/`, `src/services/`, `supabase/`), and shared TypeScript definitions.
   - If `supabase` or `supabase-postgres-best-practices` skills are available in the workspace, consult them for product-specific edge cases.
2. **Enforce environment safety**:
   - Keep public client keys (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_*`) strictly limited to safe public/anon credentials.
   - Never expose `SUPABASE_SERVICE_ROLE_KEY`, database connection URLs, or private API secrets in client-bundled code or Git-tracked files; document required keys in `.env.example`.
3. **Define shared TypeScript contracts first**:
   - Declare explicit request/response DTOs, database row/insert/update types, and normalized `{ data, error }` return shapes so Frontend and Backend integrate without guesswork.

---

## Step 2: Database Schema, Migrations & Row-Level Security (RLS)

1. **Migration-driven schema changes**:
   - Write repeatable, ordered SQL migrations under `supabase/migrations/` (using explicit constraints, `timestamptz` timestamps, `NOT NULL` defaults where appropriate, and foreign key `ON DELETE` behaviors).
2. **Mandatory Row-Level Security (RLS)**:
   - Enable RLS in the same migration for every table in exposed schemas (`public`):
     ```sql
     alter table public.items enable row level security;
     ```
   - Author granular policies per operation (`select`, `insert`, `update`, `delete`) specifying `to authenticated` or `to anon` explicitly.
   - Wrap `auth.uid()` in a scalar subselect `((select auth.uid()) = user_id)` so Postgres caches it per statement instead of re-evaluating per row.
   - Add B-tree indexes on all foreign keys and columns referenced in `WHERE`, `ORDER BY`, or RLS policy predicates.

---

## Step 3: API Endpoints, Auth & Input Validation

1. **Boundary Input Validation**:
   - Never trust client payloads. Validate every input (request body, form submission, URL params, webhook headers/signatures) at the boundary using `zod` (if installed) or explicit runtime validators (checking required fields, string trim/length bounds, email/URL formats, numeric ranges, and allowed enums).
2. **Authentication & Authorization**:
   - On server routes / Edge Functions / middleware, verify identity via `supabase.auth.getUser()` (never rely solely on unverified client session state for privileged actions).
   - Handle `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `422 Validation Error`, and `429 Rate Limit` cleanly.
3. **Resilient Data Access & Error Handling**:
   - Select explicit columns (`select('id, title, created_at')`) instead of unbounded `select('*')` on wide tables, and apply pagination/limits (`.range()` / `.limit()`).
   - Map raw Postgres/HTTP errors into clean, user-safe error codes/messages without leaking SQL details or stack traces.

---

## Step 4: Backend & Security Verification Checklist

Before handing off to Frontend or Verifier/QA:

1. **Run static & build checks** (`npm run typecheck`, `npm run lint`, `npm run build` as available).
2. **Audit the backend checklist**:
   - [ ] Zero hardcoded secrets; service-role credentials never imported by client code.
   - [ ] Every public Supabase table has RLS enabled with explicit per-action policies and indexed policy/FK columns.
   - [ ] All write paths validate and sanitize inputs before database or external API calls.
   - [ ] Error responses are structured and safe for UI `error` states, and empty query results return clean empty arrays/nulls for UI `empty` states.
