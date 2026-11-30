import { drizzle } from "drizzle-orm/neon-http";

/**
 * Neon serverless Postgres connection.
 * Uses HTTP-based driver for edge compatibility (Vercel, Cloudflare Workers).
 * Connection string is injected via DATABASE_URL env variable from Neon dashboard.
 */
export const db = drizzle(process.env.DATABASE_URL!);


