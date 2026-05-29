import * as dotenv from "dotenv";
import { introspectSchema } from "./introspect";

dotenv.config();

async function main(): Promise<void> {
  const connectionString = process.env.SCHEMAPILOT_DATABASE_URL;

  if (!connectionString) {
    console.error(
      "Error: SCHEMAPILOT_DATABASE_URL environment variable is not set."
    );
    process.exit(1);
  }

  try {
    const schema = await introspectSchema(connectionString);
    console.log(JSON.stringify(schema, null, 2));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Error: Failed to connect to database — ${message}`);
    process.exit(1);
  }
}

main();
