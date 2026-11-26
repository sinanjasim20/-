// Puts stills on one numbered sheet, with a caption under each.
// Usage: node scripts/make-sheet.mjs <out.png> <image>=<caption> [<image>=<caption> ...]
// Set SHEET_COLUMNS to change the number of columns (default 4).
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const [out, ...entries] = process.argv.slice(2);
const dir = path.join("public", "_sheet");
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
const items = entries.map((entry, i) => {
  const cut = entry.indexOf("=");
  const name = `${i}${path.extname(entry.slice(0, cut))}`;
  fs.copyFileSync(entry.slice(0, cut), path.join(dir, name));
  return { src: `_sheet/${name}`, caption: entry.slice(cut + 1) };
});
const props = path.join(dir, "props.json");
fs.writeFileSync(props, JSON.stringify({ items, columns: Number(process.env.SHEET_COLUMNS ?? 4) }));
execFileSync("npx", ["remotion", "still", "Sheet", out, `--props=${props}`, "--log=error"], { stdio: "inherit" });
fs.rmSync(dir, { recursive: true, force: true });
console.log("Saved", out);
