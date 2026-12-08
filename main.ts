// You Are The Scenic Route — entry for make.fun "The GPS Has No Idea Where You Are"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Recalculating\u2026 good news: you are now the scenic route. In 400 metres, turn left into the life you meant to have.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
