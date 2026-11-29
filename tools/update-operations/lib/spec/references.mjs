import { codeUnitCompare } from "../order.mjs";
import { refName } from "./schema.mjs";

function collectNames(node, found) {
  if (Array.isArray(node)) {
    for (const entry of node) collectNames(entry, found);
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const [key, value] of Object.entries(node)) {
    if (key === "$ref" && typeof value === "string") found.add(refName(node));
    else collectNames(value, found);
  }
}

export function reachableDefinitions(roots, definitions) {
  const reached = new Set();
  const pending = [];
  const visit = (node) => {
    const found = new Set();
    collectNames(node, found);
    for (const name of found) {
      if (reached.has(name)) continue;
      reached.add(name);
      pending.push(name);
    }
  };
  for (const root of roots) visit(root);
  while (pending.length) {
    const name = pending.shift();
    visit(definitions[name]);
    for (const [candidate, value] of Object.entries(definitions)) {
      if (reached.has(candidate)) continue;
      if ((value?.allOf ?? []).some((part) => refName(part) === name)) {
        reached.add(candidate);
        pending.push(candidate);
      }
    }
  }
  return reached;
}

export function operationClosure(operation, definitions) {
  const names = [...reachableDefinitions([operation], definitions)].sort(codeUnitCompare);
  return JSON.stringify({ operation, definitions: names.map((name) => [name, definitions[name]]) });
}
