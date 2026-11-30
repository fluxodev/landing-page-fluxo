const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const assert = require("node:assert/strict");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { ImageConfigContext } = require("next/dist/shared/lib/image-config-context.shared-runtime");
const { imageConfigDefault } = require("next/dist/shared/lib/image-config");
const { registerHooks } = require("node:module");
const { pathToFileURL, fileURLToPath } = require("node:url");
const ts = require("typescript");
const sharp = require("sharp");

const campaign = path.resolve(__dirname, "..");
const root = path.resolve(campaign, "../..");
const output = path.join(campaign, "exports");
const runtime = path.join(os.homedir(), ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules");
const { chromium } = require(require.resolve("playwright", { paths: [root, runtime] }));

// Resolve the same @ alias and TSX as Next, only in this export process.
registerHooks({
  resolve(id, context, next) {
    if (id.startsWith("@/") || id.startsWith(".")) {
      const base = id.startsWith("@/") ? path.join(root, id.slice(2)) : fileURLToPath(new URL(id, context.parentURL));
      for (const ext of [".tsx", ".ts", ".css"]) {
        const file = base.endsWith(ext) ? base : base + ext;
        if (fs.existsSync(file)) return { url: pathToFileURL(file).href, shortCircuit: true };
      }
    }
    return next(id, context);
  },
  load(url, context, next) {
    if (url.endsWith(".css")) return { format: "commonjs", source: "", shortCircuit: true };
    if (/\.(jsx|tsx|ts)$/.test(url)) {
      const fileName = fileURLToPath(url);
      const { outputText } = ts.transpileModule(fs.readFileSync(fileName, "utf8"), {
        fileName, compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
      });
      return { format: "commonjs", source: outputText, shortCircuit: true };
    }
    return next(url, context);
  },
});
const { pieces } = require(path.join(campaign, "src/pieces.jsx"));
const styles = ["styles/design-tokens.css", "styles/device-frames.css", "marketing/instagram/src/print.css"]
  .map(file => fs.readFileSync(path.join(root, file), "utf8")).join("\n");
const assets = new Map([
  ...fs.readdirSync(path.join(root, "public/brand")).map(name => ["/brand/" + name, path.join(root, "public/brand", name)]),
  ["/fonts/inter-latin.woff2", path.join(root, "public/fonts/inter-latin.woff2")],
  ["/kit/04-Simbolo-monocromatico-escuro.png", path.join(root, "docs/FLUXO_Kit_Logos_PNG/04-Simbolo-monocromatico-escuro.png")],
]);

async function render(page, piece) {
  await page.setViewportSize({ width: piece.width, height: piece.height });
  const brandConfig = { ...imageConfigDefault, unoptimized: true };
  const markup = renderToStaticMarkup(createElement(ImageConfigContext.Provider, { value: brandConfig }, piece.art));
  const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>${styles}</style><body>${markup}</body></html>`;
  const url = "http://instagram.local/" + piece.name;
  await page.route(url, route => route.fulfill({ contentType: "text/html; charset=utf-8", body: html }));
  await page.goto(url);
  await page.evaluate(async () => {
    await Promise.all([400, 500, 600].map(async weight => {
      const faces = await document.fonts.load(weight + " 40px 'Inter local'");
      if (!faces.length) throw Error("Inter indisponível");
    }));
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode()));
    if (document.documentElement.scrollWidth !== innerWidth || document.documentElement.scrollHeight !== innerHeight)
      throw Error("A composição excede o viewport");
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!walker.currentNode.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      for (const rect of range.getClientRects()) {
        if (rect.left < 0 || rect.top < 0 || rect.right > innerWidth || rect.bottom > innerHeight)
          throw Error("Texto fora da peça: " + walker.currentNode.textContent);
      }
    }
  });
  const capture = await page.screenshot({ animations: "disabled", scale: "device" });
  const png = await sharp(capture).resize(piece.width, piece.height).removeAlpha().withIccProfile("srgb").png().toBuffer();
  const meta = await sharp(png).metadata();
  assert.deepEqual([meta.width, meta.height, meta.space, meta.hasProfile], [piece.width, piece.height, "srgb", true]);
  return png;
}

async function main() {
  const localChrome = process.platform === "win32" && path.join(process.env.ProgramFiles || "C:/Program Files", "Google/Chrome/Application/chrome.exe");
  const executablePath = process.env.CHROME_PATH || (localChrome && fs.existsSync(localChrome) ? localChrome : undefined);
  const browser = await chromium.launch({ executablePath, args: ["--force-color-profile=srgb", "--disable-lcd-text", "--disable-gpu"] });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2, reducedMotion: "reduce" });
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      const file = url.host === "instagram.local" && assets.get(url.pathname);
      return file ? route.fulfill({ path: file }) : route.abort();
    });
    const images = [];
    for (const piece of pieces) images.push(await render(page, piece));

    const thumbWidth = 360, gap = 18, sheetHeight = 450 + 2 * gap;
    const thumbs = await Promise.all(images.map(async (data, i) => {
      const input = await sharp(data).resize({ width: thumbWidth }).png().toBuffer();
      const { height } = await sharp(input).metadata();
      return { input, left: gap + i * (thumbWidth + gap), top: Math.round((sheetHeight - height) / 2) };
    }));
    const preview = await sharp({ create: { width: pieces.length * (thumbWidth + gap) + gap, height: sheetHeight, channels: 3, background: "#d5dbd9" } })
      .composite(thumbs).withIccProfile("srgb").png().toBuffer();
    fs.mkdirSync(output, { recursive: true });
    pieces.forEach((piece, i) => fs.writeFileSync(path.join(output, piece.name + ".png"), images[i]));
    fs.writeFileSync(path.join(campaign, "previa-interna.png"), preview);
    console.log(pieces.map(p => p.name + ".png  " + p.width + " × " + p.height + "  sRGB").join("\n"));
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
