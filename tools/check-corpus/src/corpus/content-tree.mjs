import path from "node:path";
import { createPathProbe } from "./repository-paths.mjs";
import { listDirectory } from "./file-system.mjs";

const joinRelative = (parent, name) => (parent === "" ? name : `${parent}/${name}`);

export function readContentTree(root, items, isLocalOnly) {
  const typeInRepository = createPathProbe(root, isLocalOnly);
  const types = new Map();
  const children = new Map();
  const visit = (relative, type) => {
    types.set(relative, type);
    if (type !== "directory") return;
    const entries = listDirectory(path.join(root, relative))
      .map((entry) => ({ name: entry.name, type: entry.type, path: joinRelative(relative, entry.name) }))
      .filter((entry) => !isLocalOnly(entry.path));
    children.set(relative, entries);
    entries.forEach((entry) => visit(entry.path, entry.type));
  };
  for (const item of items) {
    const type = typeInRepository(item);
    if (type !== undefined) visit(item, type);
  }
  return {
    typeOf: (relative) => types.get(relative),
    childrenOf: (relative) => children.get(relative) ?? [],
    files: () => [...types].filter(([, type]) => type === "file").map(([relative]) => relative),
  };
}
