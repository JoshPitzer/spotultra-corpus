import path from "node:path";
import { readJson } from "../files.mjs";

export function contractOf(workspace, planeId) {
  return readJson(path.join(workspace.root, planeId, workspace.config.corpus.contract));
}

export function joinList(items, rules) {
  return items.length > 1 ? `${items.slice(0, -1).join(rules.separator)}${rules.lastSeparator}${items[items.length - 1]}` : items[0];
}
