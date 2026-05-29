# quickstart.md — SchemaPilot Phase 1

## Prerequisites

- Node.js 20+
- A running PostgreSQL instance accessible from this machine
- `DATABASE_URL` environment variable pointing at the DB (see example)

## Example `.env`

DATABASE_URL=postgresql://postgres:password@localhost:5432/your_db_name

## Run (development)

Install dependencies and run the runner using `tsx` (recommended for TS runtime):

```bash
npm install
# then
npm run dev
```

Or directly with `node` after building:

```bash
npm run build
npm start
```

## Expected output

A pretty-printed JSON structure matching the Data Shape in `spec.md`. On
connection errors the runner prints a clear message and exits with non-zero status.
