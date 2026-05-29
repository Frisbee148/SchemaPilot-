# Implementation Plan: SchemaPilot — Read DB Schema (Phase 1)

**Branch**: `001-read-db-schema` | **Date**: 2026-05-29 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-read-db-schema/spec.md`

## Summary

Phase 1 delivers a small, well-typed Node.js (TypeScript) utility that connects
to a running PostgreSQL instance, reads the `public` schema via
`information_schema.columns`, and prints a structured JSON representation of the
schema to stdout. This validates connectivity and schema extraction before any
snapshot, diffing, or SQL generation work begins.

## Technical Context

**Language/Version**: Node.js 20+, TypeScript 5.x

**Primary Dependencies**: `pg` (Postgres client), `dotenv` (env loader)

**Storage**: None (in-memory only for Phase 1)

**Testing**: Manual verification with a local Postgres instance; unit tests optional
for parsing logic in later phases

**Target Platform**: Linux / macOS / Windows (Node.js runtime)

**Project Type**: CLI-style utility (library + small runner)

**Performance Goals**: N/A for Phase 1 (small metadata queries only)

**Constraints**: Keep Phase 1 dependency surface minimal (only `pg` and `dotenv`).

**Scale/Scope**: Single developer proof-of-concept for schema extraction.

## Constitution Check

No constitution gates detected for this feature in project memory. Proceeding.

## Project Structure

### Documentation (this feature)

```text
specs/001-read-db-schema/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── spec.md
```

### Source Code (implementation)

```text
src/
├── index.ts          ← entry point (loads env, prints JSON)
└── introspect.ts     ← `introspectSchema(connectionString)` implementation
```

**Structure Decision**: Single small TypeScript project rooted at `src/`.

## Phase 0: Outline & Research

- Decision: Use Node.js + TypeScript with `pg` for direct metadata queries.
- Rationale: `pg` is the official, well-supported Postgres client for Node.
- Alternatives considered: Use a higher-level migration library or ORM — rejected
  because Phase 1 must inspect raw metadata and avoid ORM abstractions.

(See `research.md` for the concise rationale.)

## Phase 1: Design & Contracts

Deliverables:

- `src/introspect.ts` exports `introspectSchema(connectionString: string): Promise<DatabaseSchema>`
- `src/index.ts` is a tiny runner that reads `DATABASE_URL` via `dotenv` and
  prints pretty JSON to stdout; handles connection errors gracefully.

### Contracts

- Function signature and output shape are documented in `contracts/introspect.contract.md`.

## Tasks (High level)

1. Implement `introspectSchema` using `pg` and the provided SQL query.
2. Implement `src/index.ts` to load env, call the function, and print output.
3. Add simple README/quickstart for running locally.
4. (Optional) Add minimal unit test around parsing logic.

## Acceptance Criteria

As documented in `spec.md`. Phase 1 is complete when running the entry script
against a local database prints a JSON object matching the Data Shape and
connection failures are explained clearly.
