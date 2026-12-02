import { messages, format } from "./config/text.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isInside } from "./paths.mjs";

export const toolRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const repositoryRoot = path.resolve(toolRoot, "..", "..");


export function cacheDirectory(value) {
  if (!value) throw new Error(format(messages.locations.missingCache));
  const resolved = path.resolve(value);
  if (isInside(repositoryRoot, resolved)) throw new Error(format(messages.locations.internalCache, resolved));
  return resolved;
}

export function outputFile(value) {
  const resolved = path.resolve(value);
  if (isInside(repositoryRoot, resolved)) throw new Error(format(messages.locations.refusedOutput, resolved));
  return resolved;
}
