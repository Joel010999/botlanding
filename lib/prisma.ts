import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pool: pg.Pool | undefined;
};

// Safe DATABASE_URL fallback to avoid crashes during Next.js static build analysis
const connectionString =
  process.env.DATABASE_URL && process.env.DATABASE_URL !== "DATABASE_URL_PLACEHOLDER"
    ? process.env.DATABASE_URL
    : "postgresql://postgres:postgres@localhost:5432/renderbyte_generator?schema=public";

// Initialize singleton pool
const pool =
  globalForPrisma.pool ??
  new pg.Pool({
    connectionString,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.pool = pool;
}

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
