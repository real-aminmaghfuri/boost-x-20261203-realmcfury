// Boost-X entry: hand the post list to the grader.
// The program only carries the list of post addresses from the bot
// folder into the output folder, byte for byte, and says nothing.
// The posts themselves are what gets scored, not this copy.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
