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
  const sizes = [
    { width: 1440, height: 900 }, { width: 768, height: 1024 },
    { width: 390, height: 844 }, { width: 320, height: 720 },
  ];
  for (const viewport of sizes) {
    const phone = viewport.width <= 390;
    const page = await browser.newPage({ viewport, hasTouch: phone, reducedMotion: "no-preference" });
    const errors = [];
    const webglUnavailable = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      if (message.text().includes("Error creating WebGL context")) webglUnavailable.push(message.text());
      else errors.push(message.text());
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
    const headingsFit = () => page.locator(".snoHero h1, .snoProject h2, .snoServices h2, .snoContact h2")
      .evaluateAll((headings) => headings.every((heading) => {
        const text = document.createRange();
        text.selectNodeContents(heading);
        return [...text.getClientRects()].every(({ left, right }) => left >= 0 && right <= innerWidth + 1);
      }));

    await page.goto(url);
    await page.locator(".snoLanding[data-sno-motion]").waitFor();
    await page.locator(".snoHero h1").getByText("para tu negocio.").waitFor();
    assert.ok(await headingsFit() && await noOverflow());
    const art = page.locator(".snoHeroArt");
    const canvas = art.locator("canvas");
    if (webglUnavailable.length === 0) {
      await page.waitForFunction(() => document.querySelector(".snoHeroArt")?.hasAttribute("data-sno-webgl"), { }, { timeout: 6000 })
        .catch((error) => { if (webglUnavailable.length === 0) throw error; });
    }
    if (webglUnavailable.length) {
      assert.equal(await style(".snoHeroVolume", "opacity"), "1");
      console.log(`${viewport.width}px · WebGL indisponible, SVG visible`);
    } else {
      assert.equal(await style(".snoHeroObject canvas", "pointer-events"), "none");
      await page.waitForFunction(() => getComputedStyle(document.querySelector(".snoHeroObject canvas")).opacity === "1");
      const beforeTurn = await canvas.screenshot();
      await page.waitForTimeout(500);
      assert.notDeepEqual(await canvas.screenshot(), beforeTurn, "WebGL mark keeps turning");
      const heroPause = page.getByRole("button", { name: "Pausar giro del isotipo" });
      await heroPause.click();
      assert.equal(await heroPause.getAttribute("aria-pressed"), "true");
      const pausedTurn = await canvas.screenshot();
      await page.waitForTimeout(500);
      assert.deepEqual(await canvas.screenshot(), pausedTurn, "WebGL mark pauses on demand");
      await heroPause.click();
    }
    await shot("inicio");
    const stage = ".snoCaseScene";
    await scrollTo(stage, viewport.height * .68);
    const firstArt = await style(".snoCaseDevice--home", "transform");
    await shot("caso-inicio");
    await scrollTo(stage, 40);
    if (viewport.width === 1440) assert.notEqual(await style(".snoCaseDevice--home", "transform"), firstArt);
    assert.equal(await style(stage, "position"), "static");
    await shot("caso-scroll");
    const screens = page.locator(".snoProject [role='img']");
    assert.equal(await screens.count(), 5);
    for (const screen of await screens.all()) {
      const { width, height } = await screen.boundingBox();
      assert.ok(Math.abs(width / height - 258 / 559) < .01, "capture keeps its original aspect ratio");
    }
    if (phone) {
      const journey = page.locator(".snoCaseJourneyScroll");
      await page.getByRole("navigation", { name: "Pantallas de reserva" }).getByText("Horario").click();
      await page.waitForFunction(() => document.querySelector(".snoCaseJourneyScroll").scrollLeft > 0);
      assert.equal(new URL(page.url()).hash, "#reserva-02");
      await journey.focus();
      assert.equal(await journey.evaluate((element) => element === document.activeElement), true);
    }
    await scrollTo(".snoServices", 30);
    await shot("servicios");
    assert.ok(await noOverflow());

    const track = page.locator(".snoStackTrack");
    const marqueeViewport = page.locator(".snoStackViewport");
    const pause = page.locator(".snoStackPause");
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
    assert.ok(await headingsFit());
    assert.deepEqual(errors, []);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await pause.waitFor({ state: "hidden" });
    assert.equal(await style(".snoStackTrack", "animation-name"), "none");
    assert.equal(await page.locator(".snoStack li:visible").count(), 11);
    assert.equal(await style(".snoHeroCopy", "animation-name"), "none");
    await page.waitForFunction(() => !document.querySelector(".snoHeroArt").hasAttribute("data-sno-webgl"));
    assert.ok(await noOverflow());
    await page.close();

    const noJs = await browser.newPage({ viewport, javaScriptEnabled: false });
    await noJs.goto(url);
    assert.equal(await noJs.locator(".snoStack li:visible").count(), 11);
    assert.ok(await noJs.locator(".snoPrimaryLink").isVisible());
    assert.ok(await noJs.locator(".snoProjectLink").isVisible());
    assert.ok(await noJs.locator(".snoContactLink").isVisible());
    await noJs.close();
  }
  console.log(`Landing checks passed. Screenshots in ${screenshots}`);
} finally {
  await browser.close();
}
