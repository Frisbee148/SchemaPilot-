# SchemaPilot Constitution

## Core Principles

### I. Schema Introspection First
Live database state is the source of truth, not migration files. SchemaPilot introspects the running PostgreSQL database to derive schema snapshots. All version control operations are grounded in actual database structure, not assumed state from prior migrations.

### II. Semantic Diff Computing
Understand structural changes at a higher level than text diffs. Distinguish between column additions, table drops, constraint modifications, index changes, and type alterations. Generate precise, minimal SQL migrations that express intent clearly and execute safely.

### III. PostgreSQL Native
First-class support for PostgreSQL-specific types (JSON, arrays, custom types), constraints (CHECK, EXCLUSION), and idioms (partial indexes, generated columns). No generic database abstraction. Leverage PostgreSQL semantics to compute correct diffs and migrations.

### IV. Reversible Migrations & Rollback
All generated migrations support bidirectional migration (forward and rollback). Track schema changes as snapshots that can be traversed in either direction. No irreversible operations without explicit user confirmation and clear documentation of data loss implications.

### V. Git-Like CLI & Mental Model
Expose schema version control with Git semantics: snapshots (like commits), branches (like refs), diffs (like `git diff`). Users interact via CLI commands that mirror Git workflow. Schema state is versioned, committable, and branch-aware.

## Schema & Migration Standards

- **PostgreSQL 12+** required; version-specific features must degrade gracefully or error explicitly.
- **All changes expressible as SQL**: Every semantic diff maps to valid PostgreSQL SQL; no operations that cannot be expressed in standard SQL.
- **Destructive operations flagged**: Table drops, column removals, constraint deletions require explicit confirmation; user must acknowledge data loss.
- **Data preservation priority**: Schema changes preserve existing data unless explicitly dropping/truncating; migration SQL includes safeguards (e.g., backup suggestions for DROP operations).

## Development Workflow

- **Schema snapshots are committed**: Each version-control operation captures a snapshot of the database schema; snapshots are stored as structured metadata (not raw SQL).
- **Migration SQL auto-generated**: Users never hand-write migrations; SchemaPilot generates SQL from semantic diffs. All generated SQL is deterministic and reproducible.
- **Testing against real databases**: Integration tests run against real PostgreSQL instances; schema introspection and migration generation are verified end-to-end.
- **Commit semantics**: Schema commits include clear messages describing what changed and why; diffs are readable and auditable.

## Governance

Constitution supersedes all other project practices. All PRs must verify compliance with these principles:
- Schema introspection logic must accurately reflect database state.
- Generated migrations must be semantically correct and reversible.
- CLI commands must follow Git-like conventions and mental models.
- All governance amendments require documentation of rationale and migration guidance for existing users.

**Version**: 1.0.0 | **Ratified**: 2026-05-29 | **Last Amended**: 2026-05-29
