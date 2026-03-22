/**
 * Export raster nodes from the TEW Figma file into public/figma/.
 * Usage: set FIGMA_TOKEN in .env.local, then:
 *   node --env-file=.env.local scripts/export-figma-images.mjs
 *
 * Or: FIGMA_TOKEN=figd_... node scripts/export-figma-images.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public", "figma");

const FILE_KEY = "jr23zjyLyvPR1fbUhrOgKc";
const TOKEN = process.env.FIGMA_TOKEN;

if (!TOKEN) {
  console.error("Missing FIGMA_TOKEN. Add it to .env.local or pass in the environment.");
  process.exit(1);
}

async function figma(pathname) {
  const res = await fetch(`https://api.figma.com/v1${pathname}`, {
    headers: { "X-Figma-Token": TOKEN },
  });
  if (!res.ok) {
    throw new Error(`${pathname} ${res.status} ${await res.text()}`);
  }
  return res.json();
}

function walk(node, acc, namePath = []) {
  if (!node) return;
  const p = [...namePath, node.name || node.id];
  const fills = node.fills;
  if (Array.isArray(fills)) {
    for (const f of fills) {
      if (f?.type === "IMAGE" && f?.imageRef) {
        acc.push({ id: node.id, name: p.join(" — ").slice(0, 80) });
        break;
      }
    }
  }
  for (const c of node.children || []) walk(c, acc, p);
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  console.log("Fetching file tree…");
  const file = await figma(`/files/${FILE_KEY}?depth=12`);
  const acc = [];
  walk(file.document, acc);

  const unique = [...new Map(acc.map((x) => [x.id, x])).values()];
  console.log(`Found ${unique.length} nodes with image fills.`);

  const batchSize = 40;
  for (let i = 0; i < unique.length; i += batchSize) {
    const batch = unique.slice(i, i + batchSize);
    const ids = batch.map((b) => b.id).join(",");
    const img = await figma(`/images/${FILE_KEY}?ids=${encodeURIComponent(ids)}&format=png&scale=2`);
    const map = img.images || {};
    for (const item of batch) {
      const url = map[item.id];
      if (!url) {
        console.warn("No URL for", item.id);
        continue;
      }
      const safe = item.id.replace(/:/g, "-") + ".png";
      const dest = path.join(OUT, safe);
      console.log("→", safe);
      await download(url, dest);
    }
  }
  console.log("Done. Files in public/figma/");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
