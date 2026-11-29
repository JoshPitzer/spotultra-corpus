import { operationsIn } from "./authoring.mjs";

export function duplicateOperations(workspace, used) {
  const keys = workspace.config.authoring.operationKeys;
  const found = [];
  for (const [specPath, document] of workspace.specs) {
    if (!used.has(specPath) && JSON.stringify(document) === JSON.stringify(workspace.original.get(specPath))) continue;
    const seen = new Set();
    for (const { plane, id } of operationsIn(document, keys)) {
      const name = `${plane} ${id}`;
      if (seen.has(name)) found.push({ spec: specPath, operation: name });
      seen.add(name);
    }
  }
  return found;
}
