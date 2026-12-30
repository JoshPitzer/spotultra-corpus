import { existsSync } from "node:fs";
import path from "node:path";
import { readText, serializeJson } from "../files.mjs";
import { codeUnitCompare } from "../order.mjs";
import { writeAtomically } from "./atomic.mjs";
import { guardWrites } from "./guard.mjs";

function onDisk(file) {
  return existsSync(file) ? readText(file) : null;
}

export function createSink(root) {
  const pending = new Map();
  return {
    text(file, content) {
      pending.set(path.resolve(file), content);
    },
    json(file, value) {
      pending.set(path.resolve(file), serializeJson(value));
    },
    remove(file) {
      pending.set(path.resolve(file), null);
    },
    read(file) {
      const key = path.resolve(file);
      return pending.has(key) ? pending.get(key) : onDisk(key);
    },
    flush() {
      const changes = [...pending]
        .map(([file, content]) => ({ file, content, previous: onDisk(file) }))
        .filter((change) => change.content !== change.previous)
        .sort((left, right) => codeUnitCompare(left.file, right.file));
      guardWrites(root, changes.map((change) => change.file));
      writeAtomically(changes);
      return changes.map((change) => path.relative(root, change.file).split(path.sep).join("/"));
    },
  };
}
