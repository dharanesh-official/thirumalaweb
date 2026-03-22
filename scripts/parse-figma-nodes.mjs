import fs from "fs";

const path = process.argv[2] || `${process.env.USERPROFILE}/AppData/Local/Temp/figma-nodes.json`;
const raw = fs.readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const j = JSON.parse(raw);

const texts = [];

function rgbToHex(c) {
  if (!c) return null;
  const r = Math.round(c.r * 255);
  const g = Math.round(c.g * 255);
  const b = Math.round(c.b * 255);
  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

function walk(n, pathParts) {
  if (!n) return;
  const p = [...pathParts, n.name || n.id];
  if (n.type === "TEXT" && n.characters) {
    const fill = n.fills?.[0]?.color;
    texts.push({
      path: p.join(" > "),
      text: n.characters,
      fontSize: n.style?.fontSize,
      fontFamily: n.style?.fontFamily,
      fontWeight: n.style?.fontWeight,
      color: rgbToHex(fill),
    });
  }
  for (const c of n.children || []) walk(c, p);
}

for (const key of Object.keys(j.nodes || {})) {
  walk(j.nodes[key].document, []);
}

console.log(JSON.stringify(texts, null, 2));
