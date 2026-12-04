// Run against a running local Next build with an already available Playwright module.
// Set PLAYWRIGHT_MODULE to its entry file and optionally LANDING_CHROME to a Chromium executable.
import assert from "node:assert/strict";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const modulePath = process.env.PLAYWRIGHT_MODULE;
assert.ok(modulePath, "Set PLAYWRIGHT_MODULE to your existing Playwright entry file");
const { chromium } = await import(pathToFileURL(modulePath).href);
const url = "http://127.0.0.1:3000/";
const screenshots = await mkdtemp(join(tmpdir(), "sno-landing-"));
const browser = await chromium.launch({ executablePath: process.env.LANDING_CHROME });

try {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport, hasTouch: viewport.width === 390 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    const shot = (scene) => page.screenshot({ path: join(screenshots, `${viewport.width}-${scene}.png`) });
    const settle = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    const scrollTo = async (selector, offset) => {
      await page.locator(selector).evaluate((element, top) => {
        window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: "instant" });
      }, offset);
      await settle();
    };
    const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    const style = (selector, property) => page.locator(selector).evaluate(
      (element, name) => getComputedStyle(element).getPropertyValue(name), property,
    );

    await page.goto(url);
    await page.locator(".snoLanding[data-sno-motion]").waitFor();
    await page.locator(".snoHero h1").waitFor();
    await shot("inicio");
    const hero = await style(".snoHeroObject", "transform");
    await scrollTo(".snoHero", -210);
    assert.notEqual(await style(".snoHeroObject", "transform"), hero);
    const mask = ".snoPaperMask";
    await scrollTo(".snoPaperTransition", viewport.height * 0.8);
    const firstMask = await style(mask, "clip-path");
    await scrollTo(".snoPaperTransition", viewport.height * 0.47);
    assert.notEqual(await style(mask, "clip-path"), firstMask);

    const stage = page.locator(".snoCaseScene");
    await scrollTo(".snoCaseRunway", viewport.width === 1440 ? 60 : 200);
    const firstTop = (await stage.boundingBox()).y;
    const firstArt = await style(".snoCaseArt", "transform");
    await shot("caso-inicio");
    await scrollTo(".snoCaseRunway", -130);
    assert.notEqual(await style(".snoCaseArt", "transform"), firstArt);
    if (viewport.width === 1440) {
      assert.ok(Math.abs((await stage.boundingBox()).y - firstTop) < 2, "stage pins on desktop");
      await scrollTo(".snoCaseRunway", -430);
      assert.ok((await stage.boundingBox()).y < firstTop - 10, "stage releases on desktop");
      await scrollTo(".snoCaseRunway", -130);
    }
    await shot("caso-scroll");
    assert.ok(await noOverflow());

    const track = page.locator(".snoStackTrack");
    const marqueeViewport = page.locator(".snoStackViewport");
    const pause = page.getByRole("button", { name: "Pausar carrusel" });
    await scrollTo(".snoStack", 80);
    await page.mouse.move(1, 1);
    assert.equal(await track.locator("ul").count(), 2);
    assert.equal(await track.locator("ul").first().locator("li").count(), 11);
    assert.equal(await track.locator("ul").last().getAttribute("aria-hidden"), "true");
    assert.ok(await track.evaluate((element) => {
      const [first, second] = [...element.children].map((group) => group.getBoundingClientRect());
      return Math.abs(first.right - second.left) < 1 && Math.abs(first.width - second.width) < 1;
    }));
    assert.ok(await marqueeViewport.evaluate((element) => {
      const { clientWidth, clientHeight, scrollWidth, scrollHeight } = element;
      return getComputedStyle(element).overflowX === "hidden"
        && clientWidth > 0 && clientWidth <= innerWidth && scrollWidth > clientWidth
        && scrollHeight === clientHeight;
    }), "viewport clips the track horizontally and leaves the logos fully visible vertically");
    const trackX = () => track.evaluate((element) => element.getBoundingClientRect().x);
    const initialX = await trackX();
    await shot("carrusel-1");
    await page.waitForTimeout(240);
    assert.ok(Math.abs(await trackX() - initialX) > 3, "marquee moves independently of scroll");
    await shot("carrusel-2");
    if (viewport.width === 1440) {
      await marqueeViewport.hover();
      await settle();
      const hoveredX = await trackX();
      await page.waitForTimeout(240);
      assert.ok(Math.abs(await trackX() - hoveredX) < 1, "hover pauses movement");
      await page.mouse.move(1, 1);
    }
    await pause.focus();
    await settle();
    const focusedX = await trackX();
    await page.waitForTimeout(240);
    assert.ok(Math.abs(await trackX() - focusedX) < 1, "keyboard focus pauses movement");
    await pause.press("Space");
    assert.equal(await pause.getAttribute("aria-pressed"), "true");
    await pause.blur();
    await settle();
    const pausedX = await trackX();
    await page.waitForTimeout(240);
    assert.ok(Math.abs(await trackX() - pausedX) < 1, "pause persists after focus leaves");
    await pause.press("Space");
    await pause.blur();
    await page.waitForTimeout(240);
    assert.ok(Math.abs(await trackX() - pausedX) > 3, "marquee resumes");
    assert.ok(await noOverflow());

    for (const section of ["proyectos", "servicios", "contacto"]) {
      await page.locator(`.snoNavigation a[href='#${section}']`).click();
      assert.equal(new URL(page.url()).hash, `#${section}`);
    }
    assert.match(await page.locator(".snoContactLink").getAttribute("href"), /^https:\/\/wa\.me\//);
    assert.equal(await page.locator(".snoProjectLink").getAttribute("href"), "https://13-cut.snoservice.uy");
    await scrollTo(".snoContact", 0);
    await shot("contacto");
    assert.deepEqual(errors, []);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await pause.waitFor({ state: "hidden" });
    assert.equal(await style(".snoStackTrack", "animation-name"), "none");
    assert.equal(await page.locator(".snoStack li:visible").count(), 11);
    assert.equal(await style(".snoCaseScene", "position"), "relative");
    assert.ok(await noOverflow());
    await page.close();

    const noJs = await browser.newPage({ viewport, javaScriptEnabled: false });
    await noJs.goto(url);
    assert.equal(await noJs.locator(".snoStack li:visible").count(), 11);
    assert.ok(await noJs.locator(".snoProjectLink").isVisible());
    assert.ok(await noJs.locator(".snoContactLink").isVisible());
    await noJs.close();
  }
  console.log(`Landing checks passed. Screenshots in ${screenshots}`);
} finally {
  await browser.close();
}
