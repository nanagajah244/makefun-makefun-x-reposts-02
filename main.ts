#!/usr/bin/env node
// makefun-x-reposts-02 — entry program.
// Job: copy POSTS.json from the repo root into the output directory.
// The competition scores X engagement (likes + 2x reposts + 2x quotes)
// on the posts listed in POSTS.json; there is no judge and no other
// computation to do. This program is intentionally a plain copy so the
// submitted artifact is exactly the list of the user's live posts.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`Copied ${source} -> ${target}`);
