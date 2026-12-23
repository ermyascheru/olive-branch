import { chromium } from "playwright-core";
import { preview } from "vite";
import { once } from "node:events";
import assert from "node:assert/strict";
import { api } from "../backend/src/http.ts";
import { connect } from "../backend/src/db/store.ts";
import { AxeBuilder } from "@axe-core/playwright";
import { artwork } from "./artwork.mjs";
const base = "http://127.0.0.1:4389";
const db = await connect();
await db.migrate();
const backend = api(db, base);
backend.listen(10000, "127.0.0.1");
await once(backend, "listening");
const server = await preview({
  root: "frontend",
  preview: { host: "127.0.0.1", port: 4389, strictPort: true },
});
let b;
try {
  b = await chromium.launch({ channel: "chrome" });
  const ctx = await b.newContext({ reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.setDefaultTimeout(7000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.request().resourceType() === "image" && r.status() >= 400)
      errors.push(r.url());
  });
  for (const width of [1440, 320, 768]) {
    await p.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/about",
      "/work",
      "/services",
      "/vision",
      "/contact",
    ]) {
      await p.goto(base + path);
      await p.waitForSelector("main h1");
      await p.evaluate(() => document.fonts.ready);
      assert.equal(await p.locator("h1").count(), 1, path);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + path,
      );
      if (width === 1440) {
        const report = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        for (const v of report.violations)
          errors.push([
            path,
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]);
      }
      if (path === "/work") {
        assert.equal(await p.locator(".grid a").count(), 5);
        await p.getByRole("button", { name: "Photography" }).click();
        assert.equal(await p.locator(".grid a").count(), 1);
      }
      if (width === 320 && path === "/") {
        await p.locator(".menu").focus();
        await p.keyboard.press("Enter");
        await p.waitForSelector("nav.open");
        await p.keyboard.press("Escape");
        assert.equal(
          await p.locator(".menu").getAttribute("aria-expanded"),
          "false",
        );
      }
    }
  }
  for (const [key, val] of Object.entries({
    name: "Test",
    email: "test@example.org",
    message: "Test",
  }))
    await p.fill("[name=" + key + "]", val);
  await p.selectOption("select", { index: 1 });
  await p.route("**/api/inquiries", (route) => route.abort(), { times: 1 });
  await p.click("form button");
  await p.getByText(/interrupted/).waitFor();
  assert.equal(await p.inputValue("textarea"), "Test");
  await p.click("form button");
  await p.getByText(/Thank you/).waitFor();
  for (const path of ["/work/3", "/missing", "/unknown/route"]) {
    await p.goto(base + path);
    await p.getByText("Page not found").waitFor();
  }
  for (const id of [0, 1, 2, 4, 5]) {
    await p.goto(base + "/work/" + id);
    await p.waitForSelector("main img");
  }
  assert.deepEqual(errors, []);
  await ctx.close();
  await artwork(b, base);
  console.log(
    "Responsive, keyboard, accessibility, portfolio, inquiry retry and motion checks passed",
  );
} finally {
  await b?.close();
  server.httpServer.close();
  backend.close();
  await db.close();
}
