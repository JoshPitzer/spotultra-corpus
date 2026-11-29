import { messages, format } from "./config/text.mjs";
import { lstatSync, realpathSync } from "node:fs";
import path from "node:path";

function existingAncestor(absolute) {
  const rest = [];
  let current = absolute;
  while (!lstatSync(current, { throwIfNoEntry: false })) {
    const parent = path.dirname(current);
    if (parent === current) break;
    rest.unshift(path.basename(current));
    current = parent;
  }
  return { existing: current, rest };
}

function realLocation(candidate) {
  const { existing, rest } = existingAncestor(path.resolve(candidate));
  try {
    return path.join(realpathSync.native(existing), ...rest);
  } catch (error) {
    throw new Error(format(messages.paths.unresolvedPath, existing, error.message));
  }
}

export function isInside(parent, candidate) {
  const relative = path.relative(realLocation(parent), realLocation(candidate));
  return relative === "" || (relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative));
}
