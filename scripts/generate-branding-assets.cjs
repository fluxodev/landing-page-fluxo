/* eslint-disable @typescript-eslint/no-require-imports */
// Re-export official raster artwork; never redraw or retype the FLUXO signature.
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "public");
const kit = path.join(root, "docs/FLUXO_Kit_Logos_PNG");
const runtime = path.join(os.homedir(), ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules");
const { chromium } = require(require.resolve("playwright", { paths: [root, runtime] }));

async function icon(size) {
  // High contrast monochrome at 16px; full official Mineral Flow symbol above it.
  const source = size === 16 ? "05-Simbolo-monocromatico-branco.png" : "01-Simbolo-colorido.png";
  const width = Math.round(size * (size <= 32 ? 0.875 : 0.75));
  const symbol = await sharp(path.join(kit, source)).trim().resize({ width }).png().toBuffer();
  const info = await sharp(symbol).metadata();
  return sharp({ create: { width: size, height: size, channels: 3, background: "#0B141B" } })
    .composite([{ input: symbol, left: Math.floor((size - info.width) / 2), top: Math.floor((size - info.height) / 2) }])
    .removeAlpha().withIccProfile("srgb").png({ compressionLevel: 9 }).toBuffer();
}

async function main() {
  for (const [name, size] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
    await fs.writeFile(path.join(output, name), await icon(size));
  }

  // ICO directory with individually rendered PNG frames for modern browsers/Windows.
  const sizes = [16, 32, 48, 96, 256];
  const frames = await Promise.all(sizes.map(icon));
  const header = Buffer.alloc(6 + sizes.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((size, index) => {
    const entry = 6 + index * 16;
    header[entry] = header[entry + 1] = size === 256 ? 0 : size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(frames[index].length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += frames[index].length;
  });
  await fs.writeFile(path.join(output, "favicon.ico"), Buffer.concat([header, ...frames]));

  // Read shared tokens; this composition is an isolated metadata asset, not page CSS.
  const tokens = await fs.readFile(path.join(root, "styles/design-tokens.css"), "utf8");
  const font = (await fs.readFile(path.join(output, "fonts/inter-latin.woff2"))).toString("base64");
  const logo = (await fs.readFile(path.join(kit, "09-Logo-horizontal-fundos-escuros.png"))).toString("base64");
  const browser = await chromium.launch({ headless: true, ...(process.env.FLUXO_BROWSER_CHANNEL ? { channel: process.env.FLUXO_BROWSER_CHANNEL } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>
      ${tokens}
      @font-face { font-family: Inter; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
      * { box-sizing: border-box; } body { margin: 0; width: 1200px; height: 630px; overflow: hidden;
        background: linear-gradient(125deg, var(--fluxo-obsidian) 28%, var(--fluxo-deep)); }
      main { position: absolute; inset: 44px; border: 1px solid rgb(163 179 185 / .22); border-radius: 24px;
        background: linear-gradient(135deg, rgb(241 245 242 / .035), rgb(11 20 27 / .25));
        box-shadow: inset 0 1px 0 rgb(241 245 242 / .05); }
      img { position: absolute; width: 660px; height: auto; left: 50%; top: 102px; transform: translateX(-50%); }
      p { position: absolute; top: 344px; left: 0; width: 100%; margin: 0; text-align: center;
        font: 400 34px/1.45 Inter, sans-serif; letter-spacing: -.025em; color: var(--fluxo-white); }
      span { display: block; color: var(--fluxo-mint); }
      main::after { content: ''; position: absolute; bottom: 48px; left: calc(50% - 40px); width: 80px;
        height: 2px; background: var(--fluxo-mint); opacity: .65; }
    </style><main><img src="data:image/png;base64,${logo}" alt="FLUXO"><p>Ideias em movimento.<span>Negócios em evolução.</span></p></main></html>`);
    await page.evaluate(async () => {
      await document.fonts.load("400 34px Inter");
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, image => image.decode()));
    });
    const screenshot = await page.screenshot({ type: "png" });
    const social = await sharp(screenshot).withIccProfile("srgb").png({ compressionLevel: 9 }).toBuffer();
    for (const name of ["og.png", "twitter-card.png"]) await fs.writeFile(path.join(output, name), social);
  } finally {
    await browser.close();
  }
  console.log("Branding assets generated in public/ (official Systema artwork, Mineral Flow tokens, Inter).");
}

main().catch(error => { console.error(error); process.exitCode = 1; });
