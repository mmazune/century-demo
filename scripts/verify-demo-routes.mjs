import { spawn } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const port = Number(process.env.VERIFY_DEMO_PORT ?? 3210);
const baseUrl = `http://127.0.0.1:${port}`;

const requiredRoutes = [
  "/",
  "/movies",
  "/movies/scary-movie",
  "/movies/backrooms",
  "/movies/toy-story-5",
  "/movies/super-mario-galaxy",
  "/cinemas",
  "/cinemas/acacia",
  "/cinemas/arena",
  "/cinemas/metroplex",
  "/booking-demo",
  "/app",
  "/gift-card",
  "/about",
  "/faq",
  "/contact",
];

const expectedNavHrefs = ["/movies", "/cinemas", "/booking-demo", "/app", "/gift-card", "/about", "/faq", "/contact"];
const nextDir = join(process.cwd(), ".next");

if (existsSync(nextDir)) {
  rmSync(nextDir, { recursive: true, force: true });
}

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

async function fetchText(path) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
  const text = await response.text();
  return { path, status: response.status, text };
}

function collectHrefs(html) {
  return [...html.matchAll(/\shref="([^"]+)"/g)].map((match) => match[1]);
}

function collectImageSources(html) {
  return [...html.matchAll(/\s(?:src|srcset)="([^"]+)"/g)].flatMap((match) =>
    match[1].split(",").map((part) => part.trim().split(" ")[0].replaceAll("&amp;", "&")),
  );
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", "-p", String(port), "-H", "127.0.0.1"], {
  cwd: process.cwd(),
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});

let output = "";
child.stdout.on("data", (chunk) => {
  output += chunk.toString();
});
child.stderr.on("data", (chunk) => {
  output += chunk.toString();
});

try {
  await waitForServer();

  const pages = await Promise.all(requiredRoutes.map(fetchText));
  for (const page of pages) {
    assert(page.status === 200, `${page.path} returned ${page.status}`);
  }

  const home = pages.find((page) => page.path === "/")?.text ?? "";
  const movieDetail = pages.find((page) => page.path === "/movies/scary-movie")?.text ?? "";
  const booking = pages.find((page) => page.path === "/booking-demo")?.text ?? "";
  const giftCard = pages.find((page) => page.path === "/gift-card")?.text ?? "";
  const hrefs = new Set(collectHrefs(home));

  for (const href of expectedNavHrefs) {
    assert(hrefs.has(href), `Main nav is missing ${href}`);
  }

  assert(home.includes("Quick Book") && hrefs.has("/booking-demo"), "Quick Book link is missing");
  assert(giftCard.includes("Give the gift of cinema"), "Gift Card route did not render the expected hero");
  assert(home.includes("Cinema Mode") || home.includes("Toggle Cinema Mode"), "Theme toggle text/label is missing");
  assert(home.includes("mobile-navigation"), "Mobile menu container is missing");
  assert(/Watch trailer for /.test(home + movieDetail), "Trailer buttons are missing accessible labels");
  assert(/\/booking-demo\?/.test(home + movieDetail), "Booking CTA with query params is missing");
  assert(booking.includes("QR ticket preview") || booking.includes("QR Ticket"), "Booking demo confirmation surface is missing");
  assert((home + movieDetail).includes("image.tmdb.org"), "Expected at least one TMDb image reference");
  assert(!/No sessions for this date/i.test(home + movieDetail), "A normal demo path shows an empty session state");

  const imageSources = collectImageSources(home + movieDetail).filter(Boolean);
  const brokenSources = imageSources.filter((src) => src === "#" || src === "undefined" || src === "null");
  assert(brokenSources.length === 0, `Broken image src values found: ${brokenSources.join(", ")}`);

  const localImages = imageSources.filter((src) => src.startsWith("/") && !src.startsWith("/_next/static/"));
  for (const src of localImages.slice(0, 20)) {
    const response = await fetch(`${baseUrl}${src}`);
    assert(response.status < 400, `Image ${src} returned ${response.status}`);
  }

  console.log(`verify-demo-routes: checked ${requiredRoutes.length} routes, ${expectedNavHrefs.length} nav links, ${imageSources.length} image refs.`);
} catch (error) {
  console.error(output.split("\n").slice(-30).join("\n"));
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  child.kill();
}
