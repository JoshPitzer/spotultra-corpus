import path from "node:path";
import { readJson } from "../files.mjs";
import { byCodeUnit } from "../order.mjs";

export function readItemPages(root, { index, fields }) {
  const items = new Map();
  for (const item of readJson(path.resolve(root, index))[fields.items]) {
    for (const source of item[fields.sources]) items.set(source[fields.url], [...(items.get(source[fields.url]) ?? []), item[fields.id]]);
  }
  return [...items].map(([url, ids]) => ({ url, items: ids })).sort((left, right) => byCodeUnit(left.url, right.url));
}
