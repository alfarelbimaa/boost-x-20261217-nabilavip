// Boost X entry, 17 December 2026 edition on make.fun.
// Four quote posts from @nabilavip, published spaced about
// fifteen minutes apart, each answering a different @makefunai
// pool post, each pool post liked from that same account.
// Organic engagement only: no held or team accounts engaged.
// This program validates POSTS.json and copies it unchanged to
// the output directory. Deterministic, standard library, offline.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const EXPECTED_POSTS = 4;
const HANDLE = "nabilavip";
const STATUS_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(botDir, "POSTS.json");

function loadPosts(path: string): string[] {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
    throw new Error("POSTS.json must hold a posts array of URL strings");
  }
  return posts as string[];
}

function validate(posts: string[]): void {
  if (posts.length !== EXPECTED_POSTS) {
    throw new Error(`this entry hands in ${EXPECTED_POSTS} posts, got ${posts.length}`);
  }
  const ids = new Set<string>();
  for (const post of posts) {
    const match = STATUS_URL.exec(post);
    if (!match) throw new Error(`not an X status URL: ${post}`);
    const [, handle, id] = match;
    if (handle.toLowerCase() !== HANDLE) {
      throw new Error(`post is not from @${HANDLE}: ${post}`);
    }
    if (ids.has(id)) throw new Error(`duplicate status id ${id}`);
    ids.add(id);
  }
}

const posts = loadPosts(listPath);
validate(posts);

mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, "POSTS.json"));
for (const [index, post] of posts.entries()) {
  console.log(`  post ${index + 1}: ${post}`);
}
