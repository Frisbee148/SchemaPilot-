# data-model.md — SchemaPilot Phase 1

## Entities

- **Table**
  - `name`: string
  - `columns`: Column[]

- **Column**
  - `name`: string
  - `type`: string
  - `nullable`: boolean
  - `default`: string | null

## DatabaseSchema (root object)

- `tables`: Table[]

## Validation rules

- `tables` MUST be an array (can be empty).
- Each table `name` MUST match the `table_name` returned by Postgres.
- Each column `default` is the raw `column_default` text or `null` when empty.

## Notes

- The `type` field captures Postgres `data_type` as a textual representation.
- Complex types (enums, arrays, composites) are preserved as returned by
  `information_schema.columns` and reviewed in later phases if normalization is needed.
