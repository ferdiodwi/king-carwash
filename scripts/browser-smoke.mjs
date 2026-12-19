import assert from "node:assert/strict";
import { join } from "node:path";

import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome-stable" });
const url = process.argv[2] || "http://127.0.0.1:3000";
if (url === "--check-maps") {
  try {
    const page = await browser.newPage({locale: "id-ID"});
    await page.goto("https://maps.app.goo.gl/6xMfDVQDvLQfeYoj7", {waitUntil: "domcontentloaded"});
    await page.getByText("King Car Wash", {exact: true}).first().waitFor({timeout: 15000});
    await page.waitForTimeout(3500);
    await page.getByText(/Buka .*08.00|Tutup .*23.00|Tutup pukul/).first().click({timeout:3000}).catch(()=>{});
    await page.waitForTimeout(2000);
    console.log(page.url(), (await page.locator("body").innerText()).slice(0,1800));
  } finally {
    await browser.close();
  }
  process.exit(0);
}
async function checkPage(width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: width === 1366 ? "no-preference" : "reduce",
    hasTouch: width <= 800,
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(8000);
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".hero-image img.shown").evaluate(img => img.decode());
  if (width === 1366) await page.waitForTimeout(1550);
  const screenshot = name => page.screenshot({ path: join("/tmp", `king-${name}-${width}.png`) });
  await screenshot("hero");
  const metrics = await page.evaluate(() => {
    const poster = document.querySelector(".poster");
    const firstLine = document.querySelector("h1 span:first-child");
    const photo = document.querySelector(".hero-image").getBoundingClientRect();
    const controls = document.querySelector(".vehicles").getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(firstLine);
    return {
      width: document.documentElement.scrollWidth,
      posterOverflow: poster.scrollWidth - poster.clientWidth,
      titleRight: Math.ceil(range.getBoundingClientRect().right),
      maxRight: Math.ceil(innerWidth <= 700 ? firstLine.getBoundingClientRect().right : innerWidth * .53),
      overlap: innerWidth <= 700 && controls.bottom > photo.top + 1,
      sections: document.querySelectorAll("main > section").length,
      badLinks: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.querySelector(a.hash)).length,
    };
  });
  console.log(width, metrics, errors);
  assert.equal(metrics.width, width);
  assert.equal(metrics.posterOverflow, 0);
  assert.ok(metrics.titleRight <= metrics.maxRight + 2);
  assert.equal(metrics.overlap, false);
  assert.equal(metrics.sections, 10);
  assert.equal(metrics.badLinks, 0);

  if (width === 390 || width === 1440) {
    const vehicles = page.locator(".vehicles button");
    await vehicles.last().click();
    const motor = page.locator(".hero-image img.shown");
    assert.match(await motor.getAttribute("src"), /cuci-motor/);
    assert.match(await page.locator(".service-image img.shown").getAttribute("src"), /tangki/);
    assert.match(await page.locator(".rate").innerText(), /Motor/);
    await motor.evaluate(img => img.decode());
    await screenshot("motor");
    const motorService = page.getByRole("button", {name: /Cuci Motor/});
    await motorService.click();
    assert.equal(await motorService.getAttribute("aria-expanded"), "false");
    await vehicles.last().click();
    assert.equal(await motorService.getAttribute("aria-expanded"), "true");
    await vehicles.first().click();
    if (width === 390) {
      await page.getByRole("button", {name: "Buka menu"}).tap();
      await page.locator("header nav").waitFor();
      await page.keyboard.press("Escape");
      await page.locator(".menu-toggle").tap();
      await page.locator("header nav a").first().tap();
      await page.locator("header nav").waitFor({state: "hidden"});
    }
    await page.locator(".hero .primary").click();
    await page.waitForURL("**/#layanan");
    await page.locator(".service-image img").first().evaluate(img => img.decode());
    await screenshot("service");
    await motorService.click();
    assert.match(await page.locator(".service-image .shown").getAttribute("src"), /tangki/);
    await page.locator(".service-list .fold:not([inert]) a").click();
    await page.waitForURL("**/#harga");
    assert.match(await page.locator(".rate").innerText(), /Motor/);
    await page.locator(".switch button").first().click();
    assert.match(await page.locator(".rate").innerText(), /Mobil/);
    await page.locator("#tentang button").click();
    await page.locator("#about-extra a").waitFor();
    await page.locator("#tentang button").click();
    const range = page.locator(".compare input");
    await range.scrollIntoViewIfNeeded();
    const bounds = await range.boundingBox();
    const y = bounds.y + bounds.height / 2;
    if (width === 390) {
      await page.touchscreen.tap(bounds.x + bounds.width * .73, y);
    } else {
      await page.mouse.move(bounds.x + bounds.width / 2, y);
      await page.mouse.down();
      await page.mouse.move(bounds.x + bounds.width * .73, y);
      await page.mouse.up();
    }
    assert.ok(Number(await range.inputValue()) > 65);
    await range.press("Home");
    assert.equal(await range.inputValue(), "0");
    await range.press("End");
    assert.equal(await range.inputValue(), "100");
    await range.press("Home");
    for (let i = 0; i < 5; i++) await range.press("PageUp");
    const track = page.locator(".track");
    await track.scrollIntoViewIfNeeded();
    await page.locator(".arrows button").last().click();
    const scrollLeft = () => track.evaluate(el => el.scrollLeft);
    assert.ok(await scrollLeft() > width * .2);
    await page.locator(".arrows button").first().click();
    const box = await track.boundingBox();
    const middle = box.y + box.height / 2;
    await page.mouse.move(box.width * .7, middle);
    await page.mouse.down();
    await page.mouse.move(box.width * .3, middle, {steps: 4});
    await page.mouse.up();
    assert.ok(await scrollLeft() > 50);
    for (const button of await page.locator(".faq button").all()) {
      await button.click();
      assert.equal(await button.getAttribute("aria-expanded"), "true");
    }
    await page.locator(".hero .secondary").click();
    await page.waitForURL("**/#kontak");
    assert.ok(await page.locator(".location a[href^='https://maps.app.goo.gl/']").count());
    const map = page.frameLocator(".location iframe");
    await map.locator("body").waitFor({ timeout: 20000 });
    await map.locator("img,canvas").first().waitFor({ state: "attached", timeout: 20000 });
    await page.waitForTimeout(1200);
    await screenshot("contact");
    await page.locator("footer").scrollIntoViewIfNeeded();
    await screenshot("footer");
    const home = page.locator("footer .wordmark");
    if (width === 390) await home.tap();
    else await home.click();
    await page.waitForURL("**/#beranda");
    await page.reload({waitUntil: "load"});
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => {
        img.loading = "eager";
        return img.decode();
      }));
    });
    // Keep the embedded map visible to Chrome during the full-page capture.
    await page.setViewportSize({width, height: await page.evaluate(() => document.body.scrollHeight)});
    await map.locator("img,canvas").first().waitFor({ state: "attached", timeout: 20000 });
    await page.waitForTimeout(1800);
    await page.screenshot({path: join("/tmp", `king-full-${width}.png`), fullPage: true});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }
  assert.deepEqual(errors, []);
  await page.close();
}
try {
  const sizes = [[1440,900], [390,844], [320,640], [768,1024], [1024,768], [1366,768], [701,850], [820,900], [700,960], [1920,1080], [375,812], [960,800]];
  for (let i = 0; i < sizes.length; i += 2) {
    await Promise.all(sizes.slice(i, i + 2).map(([w, h]) => checkPage(w, h)));
  }
} finally {
  await browser.close();
}
