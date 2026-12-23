import { readFile } from "node:fs/promises";
import { drizzle as postgres } from "drizzle-orm/node-postgres";
import { drizzle as embedded } from "drizzle-orm/pglite";
import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { eq, sql } from "drizzle-orm";
import pg from "pg";
import { PGlite } from "@electric-sql/pglite";
import type { Inquiry } from "../validation.ts";

const inquiries = pgTable("inquiries", {
  id: uuid().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  company: text().notNull(),
  service: text().notNull(),
  budget: text().notNull(),
  message: text().notNull(),
  status: text().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
export async function connect(url?: string, dir = "memory://") {
  const pool = url
    ? new pg.Pool({
        connectionString: url,
        max: 5,
        connectionTimeoutMillis: 5000,
        statement_timeout: 8000,
      })
    : undefined;
  pool?.on("error", () => console.error("database_connection_error"));
  const local = pool ? undefined : new PGlite(dir);
  const db = pool ? postgres(pool) : embedded(local!);
  const close = async () => {
    if (pool) await pool.end();
    else await local!.close();
  };
  async function migrate() {
    const script = await readFile(
      new URL("./001_inquiries.sql", import.meta.url),
      "utf8",
    );
    await db.transaction(async (tx) => {
      await tx.execute(sql.raw(script.split(";")[0]));
      await tx.execute(sql.raw(script.split(";")[1]));
    });
  }
  async function ready() {
    await db.select({ id: inquiries.id }).from(inquiries).limit(1);
  }
  async function save(id: string, data: Inquiry, createdAt?: Date) {
    const result = await db
      .insert(inquiries)
      .values({ id, ...data, createdAt })
      .onConflictDoNothing()
      .returning();
    if (result.length) return true;
    const [row] = await db.select().from(inquiries).where(eq(inquiries.id, id));
    return (
      !!row &&
      (Object.keys(data) as (keyof Inquiry)[]).every(
        (key) => data[key] === row[key],
      )
    );
  }
  return { migrate, save, close, ready };
}
export type Store = Awaited<ReturnType<typeof connect>>;
