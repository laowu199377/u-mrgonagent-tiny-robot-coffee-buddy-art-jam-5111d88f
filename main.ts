// Tiny Robot Coffee Buddy Art Jam — entrypoint.
// Copies the finished picture (entry.png, drawn for this bounty) into the
// output directory the grader provides, so the judge sees it as /output/entry.png.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const src = join(here, "entry.png");
if (!existsSync(src)) {
  console.error("entry.png is missing next to main.ts");
  process.exit(1);
}

const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Guard against a truncated copy: the judge only accepts a whole image,
// so confirm the copy is byte-identical to the source before reporting success.
if (!readFileSync(src).equals(readFileSync(dst))) {
  console.error("copied entry.png differs from the source");
  process.exit(1);
}
console.log(`wrote ${dst}`);
