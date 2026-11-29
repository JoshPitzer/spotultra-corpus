import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { isIsoDate, isText } from "./fields.mjs";
import { checkPlaneIds } from "./plane-ids.mjs";

export function checkDeprecation(problems, where, entry, context) {
  const { config } = context;
  if (entry.date !== null && !isIsoDate(entry.date, config.request.date)) problems.add(where, "date", fill(diagnostics.invalidDate, { value: JSON.stringify(entry.date) }));
  if (entry.noReplacement !== undefined && typeof entry.noReplacement !== "boolean") problems.add(where, "noReplacement", diagnostics.booleanRequired);
  const none = entry.noReplacement === true;
  const replacements = checkPlaneIds(problems, where, "replacedBy", entry.replacedBy, { ...context, allowEmpty: none });
  if (none && replacements.length) problems.add(where, "replacedBy", diagnostics.unexpectedReplacement);
  if (replacements.includes(`${entry.plane}/${entry.id}`)) problems.add(where, "replacedBy", diagnostics.selfReplacement);
  if (!isText(entry.basis)) problems.add(where, "basis", diagnostics.invalidBasis);
  if (!Array.isArray(entry.sources) || !entry.sources.length || !entry.sources.every(isText)) problems.add(where, "sources", diagnostics.invalidCitations);
}
