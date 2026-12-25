import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts: string[] = entry.posts;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify(entry, null, 2) + "\n");
console.log(`Boost-X entry: ${posts.length} posts`);
