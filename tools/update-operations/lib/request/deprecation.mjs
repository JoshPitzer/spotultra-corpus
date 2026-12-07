import diagnostics from "../diagnostics.json" with { type: "json" };
import { markerProblems } from "../../../shared/retirement/marker.mjs";
import { fill } from "../template.mjs";
import { isIsoDate, isObject, isText } from "./fields.mjs";
import { checkPlaneIds, planeIdKey } from "./plane-ids.mjs";
import { isRetired } from "./retirement.mjs";

// A `replacedBy` item is a plane/id, or `{operation, when}` where several replacements apply in different cases.
const operationOf = (item) => (isObject(item) ? item.operation : item);

export function replacementIds(entry) {
  return Array.isArray(entry.replacedBy) ? entry.replacedBy.map(operationOf) : [];
}

// The index marker a deprecate entry writes, keys in the order of the shared deprecation fields.
export function deprecationMarkerOf(entry, rules) {
  const { fields, replacement_fields: replacement, no_replacement_fields: none } = rules;
  const replacements = entry.replacedBy.map((item) => ({
    [replacement.operation]: operationOf(item),
    ...(isObject(item) && item.when !== undefined ? { [replacement.when]: item.when } : {}),
  }));
  return {
    [fields[rules.date_field]]: entry.date,
    [fields.evidence]: entry.basis,
    ...(entry.noReplacement === true
      ? { [fields.no_replacement]: { [none.reason]: entry.noReplacementReason } }
      : { [fields.replaced_by]: replacements }),
  };
}

function checkReplacementObjects(problems, where, entry, rules) {
  if (!Array.isArray(entry.replacedBy)) return;
  const allowed = Object.values(rules.replacement_fields);
  entry.replacedBy.forEach((item, position) => {
    if (!isObject(item)) return;
    const field = `replacedBy[${position}]`;
    for (const key of Object.keys(item).filter((name) => !allowed.includes(name))) problems.add(where, `${field}.${key}`, fill(diagnostics.unknownReplacementKey, { keys: allowed.join(", ") }));
    if (item.when !== undefined && !isText(item.when)) problems.add(where, `${field}.when`, diagnostics.requiredText);
  });
}

export function checkDeprecation(problems, where, entry, context) {
  const { config, index, retiring } = context;
  const rules = config.deprecation.marker;
  const before = problems.count();
  if (entry.date !== null && !isIsoDate(entry.date, config.request.date)) problems.add(where, "date", fill(diagnostics.invalidDate, { value: JSON.stringify(entry.date) }));
  if (entry.noReplacement !== undefined && typeof entry.noReplacement !== "boolean") problems.add(where, "noReplacement", diagnostics.booleanRequired);
  const none = entry.noReplacement === true;
  checkReplacementObjects(problems, where, entry, rules);
  const replacements = checkPlaneIds(problems, where, "replacedBy", Array.isArray(entry.replacedBy) ? replacementIds(entry) : entry.replacedBy, { ...context, allowEmpty: none });
  if (none && replacements.length) problems.add(where, "replacedBy", diagnostics.unexpectedReplacement);
  if (none && !isText(entry.noReplacementReason)) problems.add(where, "noReplacementReason", diagnostics.noReplacementReasonRequired);
  if (!none && entry.noReplacementReason !== undefined) problems.add(where, "noReplacementReason", diagnostics.unexpectedNoReplacementReason);
  if (replacements.includes(`${entry.plane}/${entry.id}`)) problems.add(where, "replacedBy", diagnostics.selfReplacement);
  replacements.forEach((planeId, position) => {
    if (planeIdKey(planeId, config) !== null && (retiring.has(planeId) || isRetired(index, planeId, config.retirement.marker))) problems.add(where, `replacedBy[${position}]`, fill(diagnostics.retiredReplacement, { value: planeId }));
  });
  if (!isText(entry.basis)) problems.add(where, "basis", diagnostics.invalidBasis);
  if (!Array.isArray(entry.sources) || !entry.sources.length || !entry.sources.every(isText)) problems.add(where, "sources", diagnostics.invalidCitations);
  if (problems.count() > before) return;
  // The request is sound: the marker it writes must also pass the rules tools/check-corpus applies to index.json.
  const marker = deprecationMarkerOf(entry, rules);
  const markerContext = {
    rules,
    self: `${entry.plane}/${entry.id}`,
    planeId: (value) => planeIdKey(value, config),
    isIndexed: (planeId) => Boolean(index.ids[planeId.split("/")[0]]?.[planeId.split("/")[1]]),
    isRetired: (planeId) => retiring.has(planeId) || isRetired(index, planeId, config.retirement.marker),
    isDeprecated: (planeId) => index.ids[planeId.split("/")[0]]?.[planeId.split("/")[1]]?.[rules.key] !== undefined,
  };
  for (const { field, message } of markerProblems(marker, markerContext)) problems.add(where, `${rules.key}${field ? `.${field}` : ""}`, message);
}
