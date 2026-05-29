# Contract: introspectSchema

**Function**: `introspectSchema(connectionString: string): Promise<DatabaseSchema>`

**Input**: `connectionString` — a Postgres connection string compatible with `pg`.

**Output**: `DatabaseSchema` — an object shaped like:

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
        }
      ]
    }
  ]
}
```

**Errors**:

- Throws or rejects with a descriptive `Error` when the connection fails.
- Returns empty `tables` array when no tables exist in the `public` schema.

**Notes**:

- The implementation must use the following SQL query:

```sql
SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
ORDER BY table_name, ordinal_position;
```
