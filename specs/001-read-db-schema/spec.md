# Feature Specification: SchemaPilot — Phase 1: Read DB Schema

**Feature Branch**: `001-read-db-schema`

**Created**: 2026-05-29

**Status**: Draft

**Input**: User description: "SchemaPilot — Product Specification v0.1

SchemaPilot is a version control system for PostgreSQL database schemas.

It does for databases what Git does for code — it lets developers
snapshot their database structure over time, see exactly what changed
between any two points, and automatically produce the SQL needed to
migrate between those states.

The core problem it solves: database schemas change constantly during
development, but unlike code there is no native way to track those
changes, roll them back, or understand the history of how a schema
evolved. Developers today either hand-write migration files (error-prone)
or let ORMs generate them blindly (loss of control). SchemaPilot gives
developers first-class version control over their database — with the
same mental model they already use for code.

Phase 1 Scope — DB Connection and Schema Reading

Goal
Prove that SchemaPilot can connect to a live PostgreSQL database and
read its entire schema structure as a clean, typed data object.

What Phase 1 Must Do

1. Accept a PostgreSQL connection string from the environment
2. Connect to the database successfully
3. Read all tables in the public schema
4. For each table, read all columns with:
   - Column name
   - Data type
   - Whether it allows nulls
   - Default value if one exists
5. Return this as a structured in-memory object
6. Print the result to the terminal as formatted JSON

What Phase 1 Must Not Do

- Nothing related to storing snapshots
- Nothing related to diffing
- Nothing related to SQL generation
- No CLI commands yet
- No branching

Acceptance Criteria

Phase 1 is complete when:

- Running the entry script against a real local database prints a valid JSON object representing the full schema
- Every table in the database appears in the output
- Every column appears under its correct table
- The output matches the actual database structure (verified by manual inspection in a Postgres client)
- The script handles a failed connection gracefully and prints a clear error message

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Take a single schema snapshot (Priority: P1)

A developer points SchemaPilot at a running PostgreSQL instance and requests a schema snapshot for the current `public` schema.

**Why this priority**: This is the core Phase 1 value — proving SchemaPilot can read a live database schema and present it as structured data.

**Independent Test**: With a local Postgres instance populated with at least one table, run the entry script and inspect the JSON output.

**Acceptance Scenarios**:

1. **Given** a running Postgres with connection string in `SCHEMAPILOT_DATABASE_URL`, **When** the entry script runs, **Then** it prints JSON containing all tables and their columns from the `public` schema.
2. **Given** an invalid connection string, **When** the entry script runs, **Then** it exits gracefully and prints a clear error message explaining the connection failure.

---

### Edge Cases

- Database has zero tables: script should print `{ "tables": [] }` and exit with success.
- Tables with complex types (arrays, enums, composite): type should be captured as reported by Postgres (textual type name).
- Columns with expressions/defaults: default should be captured as the textual default expression or `null` if none.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST read PostgreSQL connection string from environment variable `SCHEMAPILOT_DATABASE_URL`.
- **FR-002**: System MUST connect to the PostgreSQL instance and fail with a clear error message on connection errors.
- **FR-003**: System MUST enumerate all tables in the `public` schema.
- **FR-004**: For each table, system MUST list all columns and capture `name`, `type`, `nullable` (boolean), and `default` (text or null).
- **FR-005**: System MUST produce a single in-memory object matching the Phase 1 Data Shape and print it as pretty-formatted JSON to stdout.
- **FR-006**: The script MUST not perform any persistence, diffing, SQL generation, CLI subcommands, or branching logic in Phase 1.

### Key Entities _(include if feature involves data)_

- **Table**: `name` (string), `columns` (array of `Column`)
- **Column**: `name` (string), `type` (string), `nullable` (boolean), `default` (string or null)

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: The entry script prints a JSON object with a `tables` array; every table in `public` is present in the array.
- **SC-002**: Every column for each table is listed with `name`, `type`, `nullable`, and `default` fields.
- **SC-003**: A failed connection prints a clear error and exits non-zero.
- **SC-004**: Manual verification against a Postgres client shows the output matches actual schema for sampled databases.

## Assumptions

- SchemaPilot will run against PostgreSQL-compatible servers (Postgres >= 12 assumed).
- The environment variable `SCHEMAPILOT_DATABASE_URL` will be used to pass the connection string.
- Only the `public` schema is in scope for Phase 1.
- No authentication UI or secret management is required for Phase 1; secrets are provided via environment variables by the user.

## Data Shape for Phase 1 Output

```json
{
  "tables": [
    {
      "name": "users",
      "columns": [
        {
          "name": "id",
          "type": "uuid",
          "nullable": false,
          "default": "gen_random_uuid()"
        },
        {
          "name": "email",
          "type": "character varying",
          "nullable": false,
          "default": null
        }
      ]
    }
  ]
}
```

**Notes**: This spec follows the provided template and focuses exclusively on Phase 1 behaviour and acceptance criteria.
