import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/raftask";

const globalForDb = globalThis as unknown as {
  postgresClient?: postgres.Sql;
};

const queryClient =
  globalForDb.postgresClient ??
  postgres(connectionString, {
    max: 10,
    prepare: false
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.postgresClient = queryClient;
}

export const db = drizzle(queryClient, { schema });
export type Db = typeof db;
export { schema };
