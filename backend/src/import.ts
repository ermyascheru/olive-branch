import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { connect } from "./db/store.ts";
import { schema } from "./validation.ts";
const file = process.argv[2];
if (!file || !process.env.DATABASE_URL)
  throw Error("Specify a private legacy file and DATABASE_URL");
const rows = (await readFile(file, "utf8"))
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line, i) => {
    try {
      const record = JSON.parse(line);
      const data = schema.parse(record.data);
      const h = createHash("sha256").update(line).digest("hex");
      const id = [
        h.slice(0, 8),
        h.slice(8, 12),
        "4" + h.slice(13, 16),
        "a" + h.slice(17, 20),
        h.slice(20, 32),
      ].join("-");
      const created = new Date(record.date);
      if (!Number.isFinite(created.valueOf())) throw Error();
      return { id, data, created };
    } catch {
      throw Error("Check legacy row " + (i + 1));
    }
  });
console.log("Valid rows:", rows.length);
if (process.argv.includes("--apply")) {
  const db = await connect(process.env.DATABASE_URL);
  try {
    for (const row of rows)
      if (!(await db.save(row.id, row.data, row.created)))
        throw Error("Import conflict");
  } finally {
    await db.close();
  }
}
