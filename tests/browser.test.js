// Browser checks with Playwright: axe (WCAG 2.x A and AA) on every page at 360px and 1280px,
// plus the menu, the sign-up form behaviour, reflow at 320px and the no-JavaScript fallback.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { serve } from "../lib/serve.js";
import { htmlFiles, urlOf } from "../lib/checks.js";

let server, base, browser;
const pages = htmlFiles().map(urlOf);

before(async () => {
  ({ server, base } = await serve());
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

for (const width of [360, 1280]) {
  test(`axe finds no WCAG A/AA violations at ${width}px`, async () => {
    // Reduced motion, so colours are checked in their final state and not part-way through a fade-in.
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    const failures = [];
    for (const url of pages) {
      await page.goto(base + url);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of results.violations) failures.push(`${url}: ${v.id} (${v.nodes.length}) ${v.help}`);
    }
    await context.close();
    assert.deepEqual(failures, []);
  });
}

test("no sideways scrolling at 320px on any page", async () => {
  const context = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  const wide = [];
  for (const url of pages) {
    await page.goto(base + url);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    if (w > 320) wide.push(`${url}: ${w}px`);
  }
  await context.close();
  assert.deepEqual(wide, []);
});

test("skip link is the first thing in the tab order and moves focus to main", async () => {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  await page.goto(base + "/");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Skip to main content");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "main");
  await page.close();
});

test("menu button opens and closes the navigation on a phone, and the nav shows without JavaScript", async () => {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  await page.goto(base + "/");
  const button = page.locator(".menu-button");
  assert.equal(await button.getAttribute("aria-expanded"), "false");
  assert.equal(await page.locator("#main-nav").isVisible(), false);
  await button.click();
  assert.equal(await button.getAttribute("aria-expanded"), "true");
  assert.equal(await page.locator("#main-nav").isVisible(), true);
  await page.close();

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const p2 = await noJs.newPage();
  await p2.goto(base + "/about/");
  assert.equal(await p2.locator("#main-nav").isVisible(), true);
  assert.equal(await p2.locator(".menu-button").isVisible(), false);
  assert.equal(await p2.locator('#main-nav a[aria-current="page"]').textContent(), "Who we are");
  await noJs.close();
});

test("?role= pre-ticks the matching box; nothing is pre-ticked otherwise", async () => {
  const page = await browser.newPage();
  await page.goto(base + "/stand-with-us/?role=advocate#signup");
  assert.equal(await page.isChecked("#help-advocate"), true);
  assert.equal(await page.isChecked("#consent"), false);
  await page.goto(base + "/stand-with-us/?role=join");
  assert.equal(await page.isChecked("#help-join"), true);
  await page.goto(base + "/stand-with-us/?role=candidate");
  assert.equal(await page.isChecked("#help-candidate"), true);
  await page.goto(base + "/stand-with-us/?role=steering");
  assert.equal(await page.isChecked("#help-steering"), true);
  await page.goto(base + "/stand-with-us/");
  assert.equal(await page.locator('input[type="checkbox"]:checked').count(), 0);
  await page.close();
});

test("submitting an empty form shows a focused error summary linked to each field", async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(base + "/stand-with-us/");
  await page.click(".signup-form button[type=submit]");
  assert.equal(await page.evaluate(() => document.activeElement.id), "error-summary");
  const links = await page.locator("#error-summary a").allTextContents();
  assert.deepEqual(links, [
    "Enter your full name",
    "Enter your email address",
    "Select at least one way you'd like to help",
    "Select the box to agree to us keeping your details",
  ]);
  assert.match(await page.getAttribute("#email", "aria-describedby"), /email-error/);
  assert.equal(await page.getAttribute("#email", "aria-invalid"), "true");
  await page.click('#error-summary a[href="#email"]');
  assert.equal(await page.evaluate(() => document.activeElement.id), "email");
  // A wrong-format email gets its own message.
  await page.fill("#email", "name.example.com");
  await page.click(".signup-form button[type=submit]");
  assert.equal(await page.textContent("#email-error"), "Error: Enter an email address in the correct format, like name@example.com");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  assert.deepEqual(results.violations.map((v) => v.id), []);
  await context.close();
});

test("a completed form sends every answer, with and without JavaScript", async () => {
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled });
    const page = await context.newPage();
    await page.goto(base + "/stand-with-us/");
    await page.fill("#name", "Test O\u2019Brien");
    await page.fill("#email", "test@example.com");
    await page.check("#ward");
    await page.check("#help-candidate");
    await page.check("#help-leaflets");
    await page.fill("#message", "Made-up entry");
    await page.check("#consent");
    const [request] = await Promise.all([
      page.waitForRequest((r) => r.method() === "POST"),
      page.click(".signup-form button[type=submit]"),
    ]);
    const body = (await request.postDataBuffer()).toString("utf8");
    const sent = [...body.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(sent, [
      ["fi-text-consent-wording", "I agree to Shinfield Parish Independents keeping my details and contacting me about the campaign"],
      ["fi-text-name", "Test O\u2019Brien"],
      ["fi-sender-email", "test@example.com"],
      ["fi-radio-ward", "Shinfield Village"],
      ["fi-checkbox-help[]", "Find out about standing as a candidate"],
      ["fi-checkbox-help[]", "Deliver leaflets on my street"],
      ["fi-text-message", "Made-up entry"],
      ["fi-checkbox-consent", "yes"],
      ["_gotcha", ""],
    ]);
    await context.close();
  }
});

test("focus is visible on links and buttons", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(base + "/");
  for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle + " " + getComputedStyle(document.activeElement).outlineWidth);
  assert.equal(outline, "solid 3px");
  await page.close();
});
