import assert from "node:assert/strict";
import { join } from "node:path";

import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome-stable" });
const url = process.argv[2] || "http://127.0.0.1:3000";
try {
  for (const [width, height] of [[390,844],[1440,900],[320,640],[768,1024],[1024,768],[1366,768]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: width === 1366 ? "no-preference" : "reduce", hasTouch: width <= 800 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(5000);
    await page.goto(url, {waitUntil:"load"});
    await page.locator(".hero-images img").evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
    if (width === 1366) await page.waitForTimeout(1600);
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      height: document.querySelector("#beranda").offsetHeight,
      hero: document.querySelector("h1").getBoundingClientRect().toJSON(),
      images: [...document.querySelectorAll(".hero img")].map(img => img.naturalWidth),
    }));
    console.log(width, metrics, errors);
    await page.screenshot({path:join("/tmp", "king-"+width+".png")});
    assert.equal(metrics.width,width);
    assert.ok(metrics.images.every(Boolean));
    assert.deepEqual(errors, []);
    if (width === 390 || width === 1440) {
      if (width === 390) {
        await page.getByRole("button",{name:"Buka menu"}).tap();
        await page.keyboard.press("Escape");
        await page.locator(".menu-toggle").tap();
        await page.locator("nav a").first().tap();
        await page.locator("header nav").waitFor({state:"hidden"});
      }
      const hero = page.locator("#beranda");
      await hero.locator(".slide-controls button").last().click();
      assert.match(await hero.locator(".visible-slide").getAttribute("src"),/motor/);
      await hero.locator(".slide-controls button").first().click();
      await page.locator(".hero .primary").click();
      await page.locator(".choices button").last().click();
      assert.match(await page.locator("#harga").innerText(),/Motor/);
      await page.locator(".choices button").first().click();
      assert.match(await page.locator("#harga").innerText(),/Mobil/);
      await page.locator("#galeri button").last().click();
      await page.locator("#galeri button").first().click();
      const track = page.locator(".track");
      const bounds = await track.boundingBox();
      await page.mouse.move(bounds.x + 150, bounds.y + bounds.height / 2);
      await page.mouse.down();
      await page.mouse.move(bounds.x + 40, bounds.y + bounds.height / 2);
      await page.mouse.up();
      await page.locator("#galeri [aria-live]").filter({hasText: "2 dari 3"}).waitFor({state: "attached"});
      await page.locator(".hero .secondary").click();
      await page.waitForURL("**/#lokasi");
      assert.ok(await page.locator(".location a[href^='https://maps.app.goo.gl/']").count());
      await page.waitForTimeout(2000);
      await page.screenshot({path:join("/tmp", "king-location-"+width+".png")});
      const home = page.locator("footer .wordmark");
      await home.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => {
        const logo = document.querySelector("footer .wordmark");
        const box = logo.getBoundingClientRect();
        return logo.contains(document.elementFromPoint(box.x + 10, box.y + 20));
      });
      if (width === 390) await home.tap();
      else await home.click();
      await page.waitForURL("**/#beranda");
      assert.deepEqual(errors,[]);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
