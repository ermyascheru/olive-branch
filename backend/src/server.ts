import { mkdir } from "node:fs/promises";
import { connect } from "./db/store.ts";
import { api } from "./http.ts";
import { z } from "zod";
const prod = process.env.NODE_ENV === "production" || !!process.env.RENDER;
const url = process.env.DATABASE_URL;
if (prod && !url) throw Error("DATABASE_URL required for production");
const port = z.coerce
  .number()
  .int()
  .min(1)
  .max(65535)
  .parse(process.env.PORT || 10000);
const origin = new URL(
  process.env.FRONTEND_URL || (prod ? "" : "http://localhost:5173"),
);
if (
  (prod && origin.protocol !== "https:") ||
  origin.pathname !== "/" ||
  origin.search ||
  origin.hash
)
  throw Error("Expected frontend origin");
if (!url) await mkdir(".data", { recursive: true });
const db = await connect(url, ".data/local");
if (!url) await db.migrate();
await db.ready();
const server = api(db, origin.origin);
server.listen(port, prod ? "0.0.0.0" : "127.0.0.1", () =>
  console.log("API listening on " + port),
);
for (const sig of ["SIGTERM", "SIGINT"])
  process.once(sig, () => server.close(() => void db.close()));
