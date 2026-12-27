import { messages, format } from "../config/text.mjs";
import { existsSync } from "node:fs";
import { readJson } from "../files.mjs";
import { manifestFile } from "./layout.mjs";

export function readManifest(cache) {
  const file = manifestFile(cache);
  if (!existsSync(file)) return { sources: {} };
  const manifest = readJson(file);
  if (!manifest || typeof manifest.sources !== "object" || manifest.sources === null) throw new Error(format(messages.cacheManifest.invalidManifest, file));
  return manifest;
}

export function requirePages(cache, id) {
  const { pages } = readManifest(cache);
  if (!pages) throw new Error(format(messages.fetchPages.missingPages, id, cache));
  return pages;
}

export function requireSource(cache, id) {
  const state = readManifest(cache).sources[id];
  if (!state) throw new Error(format(messages.cacheManifest.missingSource, id, cache));
  return state;
}
