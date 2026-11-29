import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";

export function planeIdKey(value, config) {
  if (typeof value !== "string") return null;
  const [plane, id, ...rest] = value.split("/");
  const known = config.corpus.planes.some((candidate) => candidate.directory === plane);
  return rest.length === 0 && known && new RegExp(config.corpus.numericName).test(id ?? "") ? value : null;
}

export function planeIdProblem(value, index, config) {
  if (typeof value !== "string") return diagnostics.planeIdText;
  if (planeIdKey(value, config) === null) return fill(diagnostics.badPlaneId, { value: JSON.stringify(value) });
  const [plane, id] = value.split("/");
  if (!index.ids[plane]?.[id]) return fill(diagnostics.missingPlaneId, { value, index: config.corpus.index });
  return null;
}

export function checkPlaneIds(problems, where, field, values, { index, config, allowEmpty }) {
  if (!Array.isArray(values) || (!allowEmpty && !values.length)) {
    problems.add(where, field, allowEmpty ? diagnostics.planeIdList : diagnostics.nonemptyPlaneIdList);
    return [];
  }
  const seen = new Set();
  values.forEach((value, position) => {
    const problem = planeIdProblem(value, index, config);
    if (problem) problems.add(where, `${field}[${position}]`, problem);
    else if (seen.has(value)) problems.add(where, `${field}[${position}]`, fill(diagnostics.duplicatePlaneId, { value }));
    seen.add(value);
  });
  return values;
}
