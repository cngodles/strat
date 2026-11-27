#!/usr/bin/env node
// Regenerates svg/manifest.json from the files in svg/.
//
//   node scripts/build-manifest.mjs          rewrite the manifest
//   node scripts/build-manifest.mjs --check  exit 1 if it is out of date
//
// Each key is a pattern code; its value lists the suffix variants found
// (e.g. "101-C.svg" -> "101": ["C"]). Plain web patterns have no suffix.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const svgDir = join(dirname(fileURLToPath(import.meta.url)), "..", "svg");
const manifestPath = join(svgDir, "manifest.json");

const manifest = {};
for (const file of readdirSync(svgDir).sort()) {
  if (!file.endsWith(".svg")) continue;
  const [code, suffix] = file.slice(0, -4).split(/-(.*)/);
  (manifest[code] ??= []);
  if (suffix) manifest[code].push(suffix);
}
for (const suffixes of Object.values(manifest)) suffixes.sort();

const json = JSON.stringify(manifest, null, 2) + "\n";

if (process.argv.includes("--check")) {
  const current = readFileSync(manifestPath, "utf8").replace(/\r\n/g, "\n");
  if (current !== json) {
    console.error("svg/manifest.json is out of date; run: node scripts/build-manifest.mjs");
    process.exit(1);
  }
  console.log("svg/manifest.json is up to date.");
} else {
  writeFileSync(manifestPath, json);
  console.log(`Wrote ${Object.keys(manifest).length} pattern codes to svg/manifest.json`);
}
