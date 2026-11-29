import { messages, format } from "./config/text.mjs";
import { layout } from "./config/policy.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isInside } from "./paths.mjs";

export const toolRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const repositoryRoot = path.resolve(toolRoot, "..", "..");

const WRITABLE = layout.writable;

export function cacheDirectory(value) {
  if (!value) throw new Error(format(messages.locations.missingCache));
  const resolved = path.resolve(value);
  if (isInside(repositoryRoot, resolved)) throw new Error(format(messages.locations.internalCache, resolved));
  return resolved;
}

export function outputFile(value) {
  const resolved = path.resolve(value);
  const allowed = !isInside(repositoryRoot, resolved) || WRITABLE.some((folder) => isInside(path.join(repositoryRoot, folder), resolved));
  if (!allowed) throw new Error(format(messages.locations.refusedOutput, resolved, WRITABLE.join("/ and ")));
  return resolved;
}
