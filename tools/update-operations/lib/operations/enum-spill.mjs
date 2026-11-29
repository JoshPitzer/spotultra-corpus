export function enumSpill(workspace, results, touched, affected) {
  const spill = new Map();
  for (const result of results) {
    for (const action of result.enumActions ?? []) {
      if (!action.added) continue;
      for (const usage of workspace.enums.enums.get(action.id).mapping.usage) {
        if (touched.has(usage.plane_id) || affected.has(usage.plane_id)) continue;
        const key = `${usage.plane_id}|${action.id}`;
        const known = spill.get(key) ?? { operation: usage.plane_id, enum: action.id, added: [] };
        known.added = [...new Set([...known.added, ...action.added])];
        spill.set(key, known);
      }
    }
  }
  return [...spill.values()];
}
