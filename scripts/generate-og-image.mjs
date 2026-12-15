/**
 * Renders scripts/cover.html with Chrome into the two covers of the project:
 * the image social networks show (1200 × 630) and a sharper one for the README.
 */
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TEMPLATE = new URL("./cover.html", import.meta.url);
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUTPUTS = [
  { path: "public/og-image.png", width: 1200 },
  { path: "docs/images/cover.png", width: 2400 },
];

const workDir = await mkdtemp(join(tmpdir(), "dsavision-cover-"));
const render = join(workDir, "cover.png");

try {
  await promisify(execFile)(CHROME, [
    "--headless=new",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=2",
    "--window-size=1200,630",
    "--virtual-time-budget=4000",
    `--user-data-dir=${join(workDir, "profile")}`,
    `--screenshot=${render}`,
    TEMPLATE.href,
  ]);

  await mkdir(join(ROOT, "docs/images"), { recursive: true });
  for (const { path, width } of OUTPUTS) {
    const { height } = await sharp(render)
      .resize({ width })
      .png({ palette: true, quality: 95, effort: 10 })
      .toFile(join(ROOT, path));
    const { size } = await stat(join(ROOT, path));
    console.log(`${path}: ${width}x${height}, ${Math.round(size / 1024)} kB`);
  }
} finally {
  await rm(workDir, { recursive: true, force: true });
}
