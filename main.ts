import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The cover for my day off is, regrettably, also me: the same inbox, a
// shorter memory, a slower reply, and one house rule — every answer opens
// with "per my last email". The laugh is that the replacement nobody asked
// for is the one employee who never actually left the building.
const REPLY =
  "I'm out of office today. My replacement is also me — slower, with no memory, and a strict policy of replying 'per my last email' to everything.";

// The gate only accepts 1–159 characters of non-blank text; refuse to
// write anything outside it instead of shipping an entry that scores 0.
if (REPLY.length < 1 || REPLY.length > 159 || REPLY.trim().length === 0) {
  throw new Error(`entry must be 1-159 chars, got ${REPLY.length}`);
}

// The grader runs this program from its own working directory, so the
// output folder is resolved from this file's location, never from cwd.
function outputDir(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), REPLY, "utf8");
console.log(`wrote entry.txt (${REPLY.length} chars)`);
