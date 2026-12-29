import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { toolRoot } from "../lib/locations.mjs";

export const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures");
export const config = loadConfig(path.join(fixtures, "config.json"));
export const rules = config.lifecycle;
export const shipped = readJson(path.join(toolRoot, "config.json"));

export function variant(change) {
  const copy = structuredClone(shipped);
  change(copy);
  return copy;
}

export async function withTemporary(run) {
  const directory = mkdtempSync(path.join(os.tmpdir(), "upstream-refresh-"));
  try {
    return await run(directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

export function write(root, relative, value) {
  const file = path.join(root, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`);
  return file;
}
