// Copies each kit's PDF, sheets and images from ../kits into public/kits so the site serves them
// without a second copy in git. Runs before `next dev` and `next build` (package.json pre-scripts).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const src = join(import.meta.dirname, "..", "..", "kits");
const out = join(import.meta.dirname, "..", "public", "kits");
rmSync(out, { recursive: true, force: true });
let n = 0;
for (const slug of readdirSync(src)) {
  const dir = join(src, slug);
  if (!existsSync(join(dir, "pdf"))) continue;
  mkdirSync(join(out, slug), { recursive: true });
  for (const sub of ["pdf", "sheets", "assets"]) {
    if (!existsSync(join(dir, sub))) continue;
    for (const f of readdirSync(join(dir, sub))) cpSync(join(dir, sub, f), join(out, slug, f));
  }
  n++;
}
if (n === 0) throw new Error(`no kits found in ${src}`);
console.log(`copy-kits: ${n} kits`);
