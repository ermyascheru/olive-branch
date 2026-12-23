import { PGlite } from "@electric-sql/pglite";
import { connect } from "../backend/src/db/store.ts";
import { randomUUID } from "node:crypto";
import { mkdtemp } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const dir = await mkdtemp(join(tmpdir(), "olive-test-"));
const db = await connect(undefined, dir);
const id = randomUUID();
const row = {
  name: "Test",
  company: "",
  budget: "",
  message: "Recovery check",
  email: "test@example.org",
  service: "Collaboration",
};
try {
  await db.migrate();
  await db.save(id, row);
} finally {
  await db.close();
}
const source = new PGlite(dir);
await source.waitReady;
const backup = await source.dumpDataDir();
await source.close();
const target = new PGlite({ loadDataDir: backup });
try {
  const result = await target.query(
    "SELECT message FROM inquiries WHERE id=$1",
    [id],
  );
  assert.equal(result.rows[0].message, row.message);
  await assert.rejects(target.query("UPDATE inquiries SET status='invalid'"));
  console.log(
    "Restart, isolated restore and database constraint checks passed",
  );
} finally {
  await target.close();
}
