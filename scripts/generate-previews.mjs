/**
 * Makes the image link previews show for every page and language (1200 × 630): the
 * page's title next to the lesson paused mid-run, drawn by scripts/preview.html. Runs the
 * app with Vite and takes the pictures with Chrome, so they always show the real lesson.
 * Pass page paths (`/stack /queue`) to make only those.
 */
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { createServer } from "vite";

const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const APP_PORT = 5199;
const DEBUG_PORT = 9335;
/** Desktop window the lessons are photographed in; its stage keeps the card's shape. */
const APP_VIEWPORT = { width: 1180, height: 860 };
/**
 * The complexity table is photographed narrower, so its text stays readable in the card, and
 * in a window tall enough for all its rows.
 */
const NARROW_VIEWPORT = { width: 800, height: 1400 };
const VIEWPORT = { "/big-o-cheat-sheet": NARROW_VIEWPORT };
const PREVIEW_VIEWPORT = { width: 1200, height: 630 };
/** Inside of the card in scripts/preview.html, in the pictures' device pixels. */
const CARD = { width: 1236, height: 1032 };
/** Most a picture is enlarged to fill the card, so it never turns blurry. */
const MOST_ENLARGED = 1.5;
/** How far into its steps each lesson is shown; the rest are shown at 45%. */
const STEP_SHARE = {
  "/array": 0.6,
  "/linked-list": 0.75,
  "/stack": 1,
  "/queue": 1,
  "/binary-search": 0.5,
  "/sequential-search": 0.6,
  "/selection-sort": 0.4,
  "/insertion-sort": 0.5,
  "/merge-sort": 0.55,
  "/quick-sort": 0.5,
  "/hash-table": 0.62,
  "/open-addressing": 0.7,
  "/set": 0.6,
  "/binary-search-tree": 0.6,
  "/tree-traversals": 0.55,
  "/avl-tree": 0.7,
  "/heap": 0.6,
  "/heap-sort": 0.6,
  "/activity-selection": 0.7,
  "/fibonacci": 1,
  "/coin-change": 1,
  "/knapsack": 0.6,
  "/longest-common-subsequence": 1,
};
/** Big-O moves through chapters instead: its preview shows the growth curves. */
const CHAPTER = { "/big-o-notation": 3 };
const only = process.argv.slice(2);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const app = await createServer({
  root: ROOT,
  logLevel: "error",
  server: { port: APP_PORT, strictPort: true },
});
await app.listen();
const load = (path) => app.ssrLoadModule(path);
const { getPageSeo, PUBLISHED_PATHS, previewImagePath } = await load("/src/seo/pageSeo.ts");
const { COURSE_MODULES } = await load("/src/data/course.ts");
const { localizePath } = await load("/src/i18n/localeRoutes.ts");
const { SUPPORTED_LOCALES } = await load("/src/i18n/localePreference.ts");
const RESOURCES = {
  en: (await load("/src/i18n/locales/en/index.ts")).en,
  es: (await load("/src/i18n/locales/es/index.ts")).es,
};

const workDir = await mkdtemp(join(tmpdir(), "dsavision-previews-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${join(workDir, "profile")}`,
    "--allow-file-access-from-files",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--mute-audio",
    "about:blank",
  ],
  { stdio: "ignore" },
);

/** A minimal DevTools protocol client for the one tab Chrome opens. */
async function connect() {
  let address;
  for (let attempt = 0; attempt < 50 && !address; attempt++) {
    await sleep(200);
    try {
      const targets = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
      address = targets.find((target) => target.type === "page")?.webSocketDebuggerUrl;
    } catch {
      // Chrome is still starting.
    }
  }
  if (!address) {
    throw new Error("Chrome did not start.");
  }
  const socket = new WebSocket(address);
  await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
  let lastId = 0;
  const waiting = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const call = waiting.get(message.id);
    if (call) {
      waiting.delete(message.id);
      if (message.error) {
        call.reject(new Error(JSON.stringify(message.error)));
      } else {
        call.resolve(message.result);
      }
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++lastId;
      waiting.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  return { socket, send };
}

const { socket, send } = await connect();

async function run(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
  }
  return result.result.value;
}

async function open(url, viewport) {
  await send("Emulation.setDeviceMetricsOverride", { ...viewport, deviceScaleFactor: 2, mobile: false });
  await send("Page.navigate", { url });
  for (let attempt = 0; attempt < 50; attempt++) {
    await sleep(100);
    if ((await run("document.readyState")) === "complete") {
      break;
    }
  }
  await run("document.fonts.ready.then(() => true)");
}

async function screenshot(clip) {
  const { data } = await send("Page.captureScreenshot", {
    format: "png",
    clip: { ...clip, scale: 1 },
    captureBeyondViewport: false,
  });
  return Buffer.from(data, "base64");
}

/** Lets every movement end, so the picture shows the step at rest. */
const SETTLE = `(async () => {
  for (let round = 0; round < 6; round++) {
    document.getAnimations().forEach((animation) => { try { animation.finish(); } catch {} });
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  return true;
})()`;

/** Opens a page, moves it to its step and returns the picture of its stage and header. */
async function photographPage(path, locale) {
  // The app follows the visitor's saved language, which must match the address.
  await open(`http://localhost:${APP_PORT}/robots.txt`, APP_VIEWPORT);
  await run(`localStorage.setItem("dsavision-locale", ${JSON.stringify(locale)}); true`);
  const viewport = VIEWPORT[path] ?? APP_VIEWPORT;
  await open(`http://localhost:${APP_PORT}${localizePath(path, locale)}`, viewport);
  await sleep(900);
  const share = STEP_SHARE[path] ?? 0.45;
  const found = await run(`(async () => {
    const shown = (element) => element.getClientRects().length > 0;
    const chapters = [...document.querySelectorAll("nav")].find((nav) =>
      nav.querySelector('button[aria-current="step"]'),
    );
    const chapter = chapters?.querySelectorAll("button")[${CHAPTER[path] ?? -1}];
    if (chapter) {
      chapter.click();
      await ${SETTLE};
    }
    const slider = [...document.querySelectorAll('input[type="range"]')].find(shown);
    if (slider) {
      const value = String(Math.round(${share} * Number(slider.max)));
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(slider, value);
      slider.dispatchEvent(new Event("input", { bubbles: true }));
      slider.dispatchEvent(new Event("change", { bubbles: true }));
    }
    await ${SETTLE};
    const stage = [...document.querySelectorAll('[data-guide="stage"]')].find(shown);
    // The canvas's own buttons (zoom, full screen) are not part of the lesson.
    const canvasToggle = document.getElementById("canvas-fullscreen-toggle");
    for (const control of [canvasToggle, canvasToggle?.nextElementSibling]) {
      if (control) control.style.visibility = "hidden";
    }
    // The complexity table has no stage: its first section stands for it.
    const firstTable = document.querySelector("main table");
    const target =
      stage?.querySelector('[role="tabpanel"]') ?? stage ?? firstTable?.closest("section") ?? firstTable;
    if (!target) return null;
    // Everything photographed fits the window as the page opens, so it never scrolls.
    await ${SETTLE};
    const box = target.getBoundingClientRect();
    if (!stage) {
      box.x -= 12;
      box.y -= 12;
      box.width += 24;
      // Down to the last row and its shadow: the notes under the table stay out.
      box.height = firstTable.getBoundingClientRect().bottom + 22 - box.y;
    }
    const chips = [...document.querySelectorAll("main header button, main [role=banner] button")]
      .map((button) => button.textContent.trim().match(/^O\\(.*\\)/)?.[0])
      .filter(Boolean)
      .slice(0, 2);
    return { x: box.left, y: box.top, width: box.width, height: box.height, chips };
  })()`);
  if (!found) {
    throw new Error(`${path}: nothing to photograph`);
  }
  const { chips, ...box } = found;
  const clip = {
    x: Math.round(box.x),
    y: Math.round(box.y),
    width: Math.round(box.width),
    // The stage's rounded bottom border runs along the last pixels.
    height: Math.round(Math.min(box.height, viewport.height - box.y) - 12),
  };
  const image = await screenshot(clip);
  if (process.env.PREVIEW_DEBUG) {
    await sharp(image).toFile(join(process.env.PREVIEW_DEBUG, `${locale}${path.replaceAll("/", "-")}.png`));
  }
  return { image, chips };
}

/** The colour at the picture's corner, so the card around it matches. */
async function cornerColor(image) {
  const { data } = await sharp(image)
    .extract({ left: 4, top: 4, width: 1, height: 1 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { r: data[0], g: data[1], b: data[2] };
}

/**
 * Crops the empty margin around the lesson and gives it back evenly, in the card's
 * shape, so a small structure fills the card without being blown up past sharpness.
 */
async function frame(image, background) {
  let content = image;
  try {
    content = await sharp(image).trim({ background, threshold: 12 }).toBuffer();
  } catch {
    // Nothing to crop.
  }
  const { width, height } = await sharp(content).metadata();
  const margin = Math.round(Math.max(width, height) * 0.06) + 40;
  const ratio = CARD.width / CARD.height;
  const framedWidth = Math.round(
    Math.max(width + 2 * margin, (height + 2 * margin) * ratio, CARD.width / MOST_ENLARGED),
  );
  const framedHeight = Math.round(framedWidth / ratio);
  const left = Math.floor((framedWidth - width) / 2);
  const top = Math.floor((framedHeight - height) / 2);
  return sharp(content)
    .extend({
      left,
      right: framedWidth - width - left,
      top,
      bottom: framedHeight - height - top,
      background,
    })
    .png()
    .toBuffer();
}

function moduleLabel(path, locale) {
  const resources = RESOURCES[locale];
  const module = COURSE_MODULES.find((candidate) =>
    candidate.lessons.some((lesson) => lesson.route === path),
  );
  return module
    ? resources.common.course.modules[module.id]
    : resources.catalog.cheatSheet.eyebrow;
}

async function save(image, path, locale) {
  const file = join(ROOT, "public", previewImagePath(path, locale));
  await mkdir(dirname(file), { recursive: true });
  await sharp(image)
    .resize({ width: PREVIEW_VIEWPORT.width })
    .png({ palette: true, quality: 95, effort: 10 })
    .toFile(file);
  const { size } = await stat(file);
  console.log(`${file.slice(ROOT.length)}: ${Math.round(size / 1024)} kB`);
}

/** The home page shows the site's cover, with its heading in the page's language. */
async function makeHome(locale) {
  const { titleStart, titleHighlight } = RESOURCES[locale].catalog.home;
  await open(pathToFileURL(join(ROOT, "scripts/cover.html")).href, PREVIEW_VIEWPORT);
  const lines = [
    ...titleStart.split(" "),
    ...titleHighlight.split(" ").map((word) => `<em>${word}</em>`),
  ];
  await run(`(async () => {
    document.documentElement.lang = ${JSON.stringify(locale)};
    document.querySelector("h1").innerHTML = ${JSON.stringify(lines.join("<br />"))};
    await Promise.all([...document.images].map((image) => image.decode()));
    return true;
  })()`);
  await save(await screenshot({ x: 0, y: 0, ...PREVIEW_VIEWPORT }), "/", locale);
}

async function makeLesson(path, locale) {
  const { image, chips } = await photographPage(path, locale);
  const background = await cornerColor(image);
  const { previewImage } = RESOURCES[locale].seo;
  const content = {
    lang: locale,
    module: moduleLabel(path, locale),
    title: getPageSeo(path, locale).heading,
    chips: chips.map((value, index) => [index === 0 ? previewImage.time : previewImage.space, value]),
    shot: `data:image/png;base64,${(await frame(image, background)).toString("base64")}`,
    background: `rgb(${background.r} ${background.g} ${background.b})`,
  };
  await open(pathToFileURL(join(ROOT, "scripts/preview.html")).href, PREVIEW_VIEWPORT);
  await run(`window.fillPreview(${JSON.stringify(content)})`);
  await save(await screenshot({ x: 0, y: 0, ...PREVIEW_VIEWPORT }), path, locale);
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: "light" },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });
  // The first-visit guide would cover the lesson.
  await open(`http://localhost:${APP_PORT}/robots.txt`, APP_VIEWPORT);
  await run(`localStorage.setItem("dsavision-guide-seen", "true"); true`);

  for (const path of PUBLISHED_PATHS) {
    if (only.length > 0 && !only.includes(path)) {
      continue;
    }
    for (const locale of SUPPORTED_LOCALES) {
      if (path === "/") {
        // The English home keeps the cover scripts/generate-og-image.mjs makes.
        if (locale !== "en") {
          await makeHome(locale);
        }
      } else {
        await makeLesson(path, locale);
      }
    }
  }
} finally {
  socket.close();
  const closed = new Promise((resolve) => chrome.once("exit", resolve));
  chrome.kill();
  await closed;
  await app.close();
  await rm(workDir, { recursive: true, force: true, maxRetries: 5 });
}
