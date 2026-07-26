import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { chromium, expect } from "@playwright/test";

const port = Number(process.env.VERIFY_UI_PORT ?? 3211);
const baseUrl = `http://127.0.0.1:${port}`;
const widths = [390, 768, 1440, 1920];
const majorRoutes = [
  "/",
  "/movies",
  "/movies/scary-movie",
  "/movies/backrooms",
  "/movies/toy-story-5",
  "/movies/super-mario-galaxy",
  "/movies/the-odyssey",
  "/booking-demo",
  "/gift-card",
  "/about",
  "/faq",
  "/cinemas",
  "/cinemas/acacia",
  "/cinemas/arena",
  "/cinemas/metroplex",
  "/app",
  "/contact",
];

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer() {
  const started = Date.now();
  while (Date.now() - started < 45000) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      await wait(600);
    }
  }
  throw new Error(`Timed out waiting for ${baseUrl}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function assertNoHorizontalOverflow(page, route, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  assert(overflow.scrollWidth <= overflow.clientWidth + 1, `${route} overflows at ${width}px: ${overflow.scrollWidth} > ${overflow.clientWidth}`);
}

async function clickFirstVisible(locator) {
  const count = await locator.count();
  for (let index = 0; index < count; index += 1) {
    const item = locator.nth(index);
    if (await item.isVisible()) {
      await item.click();
      return;
    }
  }
  throw new Error("No visible matching control found");
}

async function gotoReady(page, path) {
  const response = await page.goto(`${baseUrl}${path}`, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");
  await page.waitForTimeout(250);
  return response;
}

const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
assert(existsSync(nextBin), "Next.js binary missing. Run npm install first.");

const child = spawn(process.execPath, [nextBin, "dev", "-p", String(port), "-H", "127.0.0.1"], {
  cwd: process.cwd(),
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});

let serverOutput = "";
child.stdout.on("data", (chunk) => {
  serverOutput += chunk.toString();
});
child.stderr.on("data", (chunk) => {
  serverOutput += chunk.toString();
});

const browserErrors = [];
let browser;

function step(label) {
  console.log(`verify-ui: ${label}`);
}

try {
  step("waiting for local server");
  await waitForServer();
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.setDefaultTimeout(12000);
  page.setDefaultNavigationTimeout(45000);

  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("pageerror", (error) => browserErrors.push(error.message));

  step("checking major routes");
  for (const route of majorRoutes) {
    const response = await gotoReady(page, route);
    assert(response && response.status() < 400, `${route} returned ${response?.status()}`);
  }

  step("checking header and footer links");
  await gotoReady(page, "");
  await page.evaluate(() => {
    window.localStorage.removeItem("century-cinemax-theme");
    document.body.classList.remove("cinema-mode");
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");
  const headerHrefs = await page.locator("header a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  for (const href of ["/movies", "/cinemas", "/booking-demo", "/app", "/gift-card", "/about", "/faq", "/contact"]) {
    assert(headerHrefs.includes(href), `Header missing ${href}`);
  }

  const footerHrefs = await page.locator("footer a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  for (const href of ["/movies", "/cinemas/acacia", "/cinemas/arena", "/cinemas/metroplex", "/gift-card", "/contact", "/faq", "/booking-demo"]) {
    assert(footerHrefs.includes(href), `Footer missing ${href}`);
  }

  step("checking search and account panels");
  await clickFirstVisible(page.getByRole("button", { name: /search movies/i }));
  await expect(page.getByRole("heading", { name: /find a movie/i })).toBeVisible();
  await page.getByRole("searchbox", { name: /search century movies/i }).fill("scary");
  await expect(page.locator("#header-action-panel").getByRole("link", { name: "Scary Movie" })).toBeVisible();
  await page.keyboard.press("Escape");

  await clickFirstVisible(page.getByRole("button", { name: /^account$/i }));
  await expect(page.getByText(/Account demo coming soon/i)).toBeVisible();
  await page.keyboard.press("Escape");

  step("checking trailer modal");
  await clickFirstVisible(page.getByRole("button", { name: /watch trailer for/i }));
  const trailerDialog = page.getByRole("dialog", { name: /trailer/i });
  await expect(trailerDialog).toBeVisible();
  await page.getByRole("button", { name: /close trailer/i }).click();
  await expect(trailerDialog).toBeHidden();

  step("checking theme persistence");
  await page.locator('header button[aria-label="Switch to Cinema Mode"]').first().click();
  await expect(page.locator("body")).toHaveClass(/cinema-mode/);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");
  await expect(page.locator("body")).toHaveClass(/cinema-mode/);
  await page.locator('header button[aria-label="Switch to Light Mode"]').first().click();

  step("checking quick book and movie CTA");
  await clickFirstVisible(page.getByRole("link", { name: /quick book/i }));
  await expect(page).toHaveURL(/\/booking-demo/);

  await gotoReady(page, "/movies/scary-movie");
  await clickFirstVisible(page.getByRole("link", { name: /book now|preview booking/i }));
  await expect(page).toHaveURL(/\/booking-demo\?/);

  step("checking booking flow to QR");
  await gotoReady(page, "/booking-demo?movie=scary-movie&cinema=acacia");
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByLabel("Phone").fill("+256700000000");
  await page.getByLabel("Email").fill("guest@example.com");
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: /mobile money/i }).click();
  await page.getByRole("button", { name: /create demo ticket/i }).click();
  await expect(page.getByText(/Your Demo Ticket Is Ready/i)).toBeVisible();
  await expect(page.getByText(/Century Cinemax/).last()).toBeVisible();

  step("checking gift card preview");
  await gotoReady(page, "/gift-card");
  await page.getByRole("button", { name: /preview gift card/i }).click();
  await expect(page.getByText(/Preview ready/i)).toBeVisible();

  step("checking contact demo submit");
  await gotoReady(page, "/contact?topic=app-waitlist");
  await page.getByLabel("Name").fill("Demo Guest");
  await page.getByLabel("Email").fill("guest@example.com");
  await page.getByLabel("Message").fill("Please keep me updated about the app.");
  await page.getByRole("button", { name: /submit demo inquiry/i }).click();
  await expect(page.getByText(/Demo inquiry saved/i)).toBeVisible();

  step("checking mobile menu");
  await page.setViewportSize({ width: 390, height: 900 });
  await gotoReady(page, "");
  await page.getByRole("button", { name: /open mobile navigation/i }).click();
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await page.locator("#mobile-navigation").getByRole("link", { name: "Movies" }).click();
  await expect(page).toHaveURL(/\/movies/);

  step("checking responsive overflow");
  for (const width of widths) {
    for (const route of ["/", "/movies", "/booking-demo", "/gift-card", "/contact", "/cinemas/acacia"]) {
      await assertNoHorizontalOverflow(page, route, width);
    }
  }

  assert(browserErrors.length === 0, `Browser errors found:\n${browserErrors.join("\n")}`);
  console.log(`verify-ui-links: checked ${majorRoutes.length} routes, nav/footer, trailer, booking, gift card, contact, theme, mobile menu, and ${widths.length} responsive widths.`);
} catch (error) {
  console.error(serverOutput.split("\n").slice(-30).join("\n"));
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  child.kill();
}

