// oneliner-ex-one-word — a make.fun entry for "Describe Your Ex in One Word".
// The entry is a single word, written to /output/entry.txt.
// The joke: the whole relationship, summed up as one click on a button
// everybody has pressed at least once and immediately regretted pressing sooner.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Unsubscribe";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
