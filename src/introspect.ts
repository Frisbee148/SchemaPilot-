import { Client } from "pg";

export interface Column {
  name: string;
  type: string;
  nullable: boolean;
  default: string | null;
}

export interface Table {
  name: string;
  columns: Column[];
}

export interface DatabaseSchema {
  tables: Table[];
}

const QUERY = `
  SELECT table_name, column_name, data_type, is_nullable, column_default
  FROM information_schema.columns
  WHERE table_schema = 'public'
  ORDER BY table_name, ordinal_position
`;

export async function introspectSchema(
  connectionString: string
): Promise<DatabaseSchema> {
  const client = new Client({ connectionString });
  await client.connect();

  try {
    const result = await client.query(QUERY);

    const tableMap = new Map<string, Column[]>();

    for (const row of result.rows) {
      const tableName: string = row.table_name;
      const column: Column = {
        name: row.column_name,
        type: row.data_type,
        nullable: row.is_nullable === "YES",
        default: row.column_default ?? null,
      };

      if (!tableMap.has(tableName)) {
        tableMap.set(tableName, []);
      }
      tableMap.get(tableName)!.push(column);
    }

    const tables: Table[] = Array.from(tableMap.entries()).map(
      ([name, columns]) => ({ name, columns })
    );

    return { tables };
  } finally {
    await client.end();
  }
}
