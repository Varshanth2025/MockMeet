import "dotenv/config";
import { defineConfig } from 'drizzle-kit';

/** Drizzle Kit config — used by `db:push` and `db:studio` scripts */
export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
