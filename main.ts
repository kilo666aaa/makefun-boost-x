import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const posts = JSON.parse(readFileSync("POSTS.json", "utf8"));
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", JSON.stringify(posts, null, 2) + "\n");
console.log(`Boost-X entry: ${posts.length} posts`);
