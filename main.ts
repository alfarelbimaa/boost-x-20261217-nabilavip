// Entry point for the 17 Dec Boost X hand-in.
// The four addresses in POSTS.json were posted in the morning
// from the entrant account; this script only guards the list
// and mirrors it into the output folder, byte for byte.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const WANTED = 4;
const OWNER = "nabilavip";
const LINK_SHAPE = /^https:\/\/x\.com\/([^/]+)\/status\/([0-9]+)$/;

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourceFile = path.join(sourceDir, "POSTS.json");

const raw = await readFile(sourceFile, "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json: top level must carry a posts list");
}

const links = parsed.posts;
if (links.length !== WANTED) {
  throw new Error(`POSTS.json: expected ${WANTED} links, saw ${links.length}`);
}

const seen = new Set<string>();
for (const link of links) {
  if (typeof link !== "string") {
    throw new Error("POSTS.json: every entry must be a string link");
  }
  const parts = LINK_SHAPE.exec(link);
  if (parts === null) {
    throw new Error(`POSTS.json: malformed status link ${link}`);
  }
  if (parts[1].toLowerCase() !== OWNER) {
    throw new Error(`POSTS.json: ${link} is not an @${OWNER} post`);
  }
  if (seen.has(parts[2])) {
    throw new Error(`POSTS.json: status ${parts[2]} listed twice`);
  }
  seen.add(parts[2]);
}

await mkdir(targetDir, { recursive: true });
await writeFile(path.join(targetDir, "POSTS.json"), raw, "utf8");
console.log(`handing in ${links.length} posts from @${OWNER}`);
links.forEach((link, position) => {
  console.log(`  ${position + 1}. ${link}`);
});
