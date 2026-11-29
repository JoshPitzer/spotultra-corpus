import { codeUnitCompare } from "../order.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { differences } from "../differences.mjs";
import { generatedFor } from "./generated.mjs";

function comparable(node) {
  if (Array.isArray(node)) return node.map(comparable);
  if (!node || typeof node !== "object") return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === "enum") out.enum = { type: value.type, closed: value.closed, values: [...value.values].map(String).sort(codeUnitCompare) };
    else out[key] = comparable(value);
  }
  return out;
}

export function untouchedChanges(workspace, touched) {
  const { config } = workspace;
  const keys = config.authoring.operationKeys;
  const changes = [];
  for (const [specPath, document] of workspace.specs) {
    const original = workspace.original.get(specPath);
    if (JSON.stringify(original) === JSON.stringify(document)) continue;
    for (const item of Object.values(original.paths)) {
      for (const operation of Object.values(item)) {
        const plane = config.corpus.planes.find((candidate) => candidate.name === operation?.[keys.plane]);
        const id = operation?.[keys.id];
        if (!plane || touched.has(`${plane.directory}/${id}`)) continue;
        const before = findOperation(original, plane.name, id, keys);
        const after = findOperation(document, plane.name, id, keys);
        const left = generatedFor(before, original.definitions ?? {}, plane, id, "", config.contract);
        const right = after ? generatedFor(after, document.definitions ?? {}, plane, id, "", config.contract) : null;
        const found = differences(comparable(left), comparable(right), config.contract.elementKeys);
        if (found.length) changes.push({ operation: `${plane.directory}/${id}`, spec: specPath, differences: found });
      }
    }
  }
  return changes;
}
