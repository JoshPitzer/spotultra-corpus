import path from "node:path";
import { planeOf } from "../config.mjs";
import { nextId } from "../corpus/index-file.mjs";
import { readJson } from "../files.mjs";

export function allocateIds({ root, plane, count, config }) {
  planeOf(config, plane);
  const index = readJson(path.join(root, config.corpus.index));
  const first = Number(nextId(index, plane, config.corpus.reservedIds));
  return { plane, ids: Array.from({ length: count }, (_, offset) => String(first + offset)) };
}
