import { writeJson } from "../files.mjs";
import { manifestFile } from "../cache/layout.mjs";
import { readManifest } from "../cache/manifest.mjs";

export { requireSource } from "../cache/manifest.mjs";

export function recordPages(cache, state) {
  writeJson(manifestFile(cache), { ...readManifest(cache), pages: state });
}

export function recordSource(cache, id, state) {
  const manifest = readManifest(cache);
  manifest.sources[id] = state;
  writeJson(manifestFile(cache), manifest);
}
