import path from "node:path";
import { readText } from "./file-system.mjs";

const parse = (text) => {
  try {
    return { value: JSON.parse(text) };
  } catch {
    return { invalid: true };
  }
};

export function createDocumentStore(root, tree) {
  const texts = new Map();
  const parsed = new Map();
  const text = (relative) => {
    if (tree.typeOf(relative) !== "file") return undefined;
    if (!texts.has(relative)) texts.set(relative, readText(path.join(root, relative)));
    return texts.get(relative);
  };
  const parsedAt = (relative) => {
    if (!parsed.has(relative)) {
      const content = text(relative);
      parsed.set(relative, content === undefined ? {} : parse(content));
    }
    return parsed.get(relative);
  };
  return {
    text,
    json: (relative) => parsedAt(relative).value,
    isInvalidJson: (relative) => parsedAt(relative).invalid === true,
  };
}
