import { refName } from "./schema.mjs";
import { reachableDefinitions } from "./references.mjs";
import { findOperation } from "./authoring.mjs";

function rewriteReferences(node, renamed) {
  if (Array.isArray(node)) return node.map((entry) => rewriteReferences(entry, renamed));
  if (!node || typeof node !== "object") return node;
  return Object.fromEntries(
    Object.entries(node).map(([key, value]) => [key, key === "$ref" && typeof value === "string" && renamed.has(refName(node)) ? `#/definitions/${renamed.get(refName(node))}` : rewriteReferences(value, renamed)]),
  );
}

function dependsOnChanged(name, definitions, changed, memo, visiting = new Set()) {
  if (memo.has(name)) return memo.get(name);
  if (visiting.has(name)) return false;
  visiting.add(name);
  const direct = changed.has(name);
  const nested = [...reachableDefinitions([definitions[name]], definitions)].some((other) => other !== name && dependsOnChanged(other, definitions, changed, memo, visiting));
  memo.set(name, direct || nested);
  return direct || nested;
}

export function pinOperation(original, document, { plane, id, suffix, keys }) {
  const before = findOperation(original, plane, id, keys);
  const after = findOperation(document, plane, id, keys);
  if (!before || !after) return document;
  const oldDefinitions = original.definitions ?? {};
  const reached = reachableDefinitions([before.operation], oldDefinitions);
  const changed = new Set([...reached].filter((name) => JSON.stringify(oldDefinitions[name]) !== JSON.stringify(document.definitions?.[name])));
  if (!changed.size) return document;
  const memo = new Map();
  const renamed = new Map([...reached].filter((name) => dependsOnChanged(name, oldDefinitions, changed, memo)).map((name) => [name, `${name}.${suffix}`]));
  const definitions = { ...document.definitions };
  for (const [name, pinned] of renamed) definitions[pinned] = rewriteReferences(oldDefinitions[name], renamed);
  const operation = rewriteReferences(before.operation, renamed);
  const paths = { ...document.paths, [after.pathKey]: { ...document.paths[after.pathKey], [after.method]: operation } };
  return { ...document, paths, definitions };
}
