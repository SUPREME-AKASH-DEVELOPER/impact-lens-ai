// Runs after `vite build`. Puts the home page's real HTML into dist/index.html, so search engines,
// link previews and slow phones get content before any JavaScript runs.
// dist/app.html stays an empty shell for every other address (see vercel.json).
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const store = { getItem: () => null, setItem() {}, removeItem() {} };
Object.defineProperty(globalThis, "localStorage", { value: store, configurable: true });

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", logLevel: "error" });
try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const shell = await readFile("dist/index.html", "utf8");
  const slot = '<div id="root"></div>';
  if (!shell.includes(slot)) throw new Error("dist/index.html has no empty #root to fill");
  await writeFile("dist/app.html", shell.replace(/\s*<link rel="canonical"[^>]*>/, "").replace("<head>", '<head>\n    <meta name="robots" content="noindex" />'));
  await writeFile("dist/index.html", shell.replace(slot, () => `<div id="root">${render()}</div>`));
  console.log("prerendered /");
} finally {
  await vite.close();
}
