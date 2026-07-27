#!/usr/bin/env node
/**
 * Fills ./assets from existing vertical public/ images so blog:place-images and
 * project:place-images can run (round-trip or CI) without external generation.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { resolveVerticals, REPO_ROOT as root } from "./lib/verticals.mjs";

const assets = path.join(root, "assets");
const verticalFilter = process.argv.find((a) => a.startsWith("--vertical=")) ?? "";

function readBlogManifest() {
  const cmd = verticalFilter
    ? `node scripts/blog-image-manifest.mjs ${verticalFilter}`
    : "node scripts/blog-image-manifest.mjs";
  const out = execSync(cmd, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(out.trim());
}

fs.mkdirSync(assets, { recursive: true });

let blog = 0;
for (const e of readBlogManifest()) {
  const src = path.join(root, "verticals", e.vertical, "public", e.imagePath.replace(/^\//, ""));
  const dest = path.join(assets, `${e.id}.jpg`);
  if (!fs.existsSync(src)) {
    console.warn("Blog missing source:", src);
    continue;
  }
  fs.copyFileSync(src, dest);
  blog++;
}

const projectVerticals = resolveVerticals();

let proj = 0;
for (const vertical of projectVerticals) {
  for (let n = 1; n <= 30; n++) {
    const src = path.join(
      root,
      "verticals",
      vertical,
      "public",
      "images",
      "projects",
      `project-${vertical}-${n}.jpg`
    );
    const dest = path.join(assets, `${vertical}-${n}.jpg`);
    if (!fs.existsSync(src)) {
      continue;
    }
    fs.copyFileSync(src, dest);
    proj++;
  }
}

console.log(`sync-assets-from-public: blog ${blog} files, project slots ${proj} files → ${path.relative(root, assets)}`);
