import assert from "node:assert/strict";
export async function artwork(browser, base) {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    await page.addInitScript(() => {
      window.started = [];
      document.addEventListener("animationstart", (e) => {
        if (e.target.matches(".art")) window.started.push(e.target.className);
      });
    });
    await page.goto(base);
    for (const name of ["hero", "slate", "desk"]) {
      const image = page.locator("." + name);
      await image.evaluate((el) =>
        el.parentElement.scrollIntoView({ block: "center" }),
      );
      await page.waitForSelector("." + name + ".entered", { timeout: 6000 });
      await image.evaluate(async (el) => {
        await el.decode();
        await Promise.all(el.getAnimations().map((a) => a.finished));
      });
      assert.ok(
        await image.evaluate((el, n) => {
          const r = el.getBoundingClientRect();
          return (
            window.started.some((c) => c.includes(n)) &&
            r.left >= -1 &&
            r.right <= innerWidth + 1 &&
            r.bottom > 0 &&
            r.top < innerHeight &&
            getComputedStyle(el).opacity === "1"
          );
        }, name),
        name,
      );
    }
    await page.close();
  }
}
