import { connect } from "./db/store.ts";
if (!process.env.DATABASE_URL) throw Error("Set DATABASE_URL for migration");
const store = await connect(process.env.DATABASE_URL);
try {
  await store.migrate();
  await store.ready();
  console.log("Migration 001 verified");
} finally {
  await store.close();
}
