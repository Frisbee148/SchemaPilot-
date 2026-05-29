# research.md — SchemaPilot Phase 1

## Decisions

- Decision: Use Node.js 20+ and TypeScript 5.x as runtime and language.
- Decision: Use `pg` to query `information_schema.columns` directly.
- Decision: Keep Phase 1 minimal: no persistence, no CLI framework, no extra deps.

## Rationale

- `pg` is the standard Postgres driver for Node and provides a simple API to
  execute the metadata query required.
- TypeScript provides type safety for the Data Shape and helps prevent regressions
  while implementing the schema extraction.

## Alternatives considered

- Using an ORM (TypeORM/Prisma): rejected because ORMs intentionally abstract
  schema details and may not expose raw metadata consistently.
- Using a different language/runtime: rejected for team familiarity and
  ecosystem reasons (Node + TypeScript preferred).

## Outcome

All unknowns resolved — proceed with the implementation plan in `plan.md`.
