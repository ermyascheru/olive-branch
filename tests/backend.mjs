import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { connect } from "../backend/src/db/store.ts";
import { api } from "../backend/src/http.ts";
import { titles } from "../shared/services.ts";
const origin = "https://test.example";
const db = await connect(process.env.TEST_DATABASE_URL);
const server = api(db, origin, 15);
try {
  await db.migrate();
  await db.migrate();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const send = (body, method = "POST", site = origin, key = randomUUID()) =>
    fetch(base + "/api/inquiries", {
      method,
      headers: {
        origin: site,
        "content-type": "application/json",
        "idempotency-key": key,
      },
      body: JSON.stringify(body),
    });
  const valid = {
    name: "Test",
    email: "test@example.org",
    message: "Test",
    service: titles[0],
  };
  assert.equal(await (await fetch(base + "/health")).text(), "ok");
  assert.equal(
    (await send(undefined, "OPTIONS")).headers.get(
      "access-control-allow-origin",
    ),
    origin,
  );
  assert.equal(
    (await send(valid, "POST", "https://other.example")).status,
    403,
  );
  assert.equal((await send(undefined, "GET")).status, 405);
  for (const bad of [
    {},
    { ...valid, admin: true },
    { ...valid, website: "bot" },
    { ...valid, service: "invalid" },
    { ...valid, email: "wrong" },
  ])
    assert.equal((await send(bad)).status, 400);
  assert.equal(
    (await send({ ...valid, message: "x".repeat(21000) })).status,
    413,
  );
  const key = randomUUID();
  const replies = await Promise.all([
    send(valid, "POST", origin, key),
    send(valid, "POST", origin, key),
  ]);
  assert.deepEqual(
    replies.map((r) => r.status),
    [201, 201],
  );
  assert.equal(
    (await send({ ...valid, name: "Changed" }, "POST", origin, key)).status,
    409,
  );
  for (let i = 0; i < 6; i++) assert.equal((await send(valid)).status, 201);
  assert.equal((await send(valid)).status, 429);
  console.log("API and database checks passed");
} finally {
  server.close();
  await db.close();
}
