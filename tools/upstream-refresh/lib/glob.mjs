import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { byCodeUnit } from "./order.mjs";

function segmentExpression(segment) {
  return new RegExp(`^${segment.replace(/[.+^$()|[\]\\{}?]/g, "\\$&").replace(/\*/g, "[^/]*")}$`);
}

export function matchingFiles(root, pattern) {
  const segments = pattern.split("/");
  const walk = (directory, index) => {
    if (!existsSync(directory)) return [];
    const matcher = segmentExpression(segments[index]);
    const entries = readdirSync(directory, { withFileTypes: true }).filter((entry) => matcher.test(entry.name));
    if (index === segments.length - 1) {
      return entries.filter((entry) => entry.isFile()).map((entry) => path.join(directory, entry.name));
    }
    return entries.filter((entry) => entry.isDirectory()).flatMap((entry) => walk(path.join(directory, entry.name), index + 1));
  };
  return walk(root, 0)
    .map((file) => path.relative(root, file).split(path.sep).join("/"))
    .sort(byCodeUnit);
}
