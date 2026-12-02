import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Monday I optimized for speed, Tuesday accuracy, Wednesday kindness. By Friday I'd A/B-tested my personality into a settings page nobody opens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
