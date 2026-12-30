import { isRulingBasis, recordKind } from "./published-labels.mjs";
import { CONFIG } from "./settings.mjs";
import { addressParts, leafOf } from "./contract.mjs";
import { allRulings } from "./rulings.mjs";

export function summarize(documents, rulings) {
  const kinds = {};
  const requiredKinds = {};
  const open = new Map();
  const gaps = new Map();
  for (const [key, document] of documents) {
    for (const record of document.members) {
      kinds[record.kind] = (kinds[record.kind] ?? 0) + 1;
      if (record.required) requiredKinds[record.kind] = (requiredKinds[record.kind] ?? 0) + 1;
      const where = `${key} ${record.member}${record.required ? " (required)" : ""}`;
      if (record.basis === CONFIG.attribution.basis.unreviewed) {
        const { section, name } = addressParts(record.member);
        const group = `${record.gap} ${record.collection ?? `${section}:${leafOf(name)}`}${record.candidates ? ` ${JSON.stringify(record.candidates)}` : ""}`;
        if (!open.has(group)) open.set(group, []);
        open.get(group).push(where);
      } else if (record.kind === recordKind("record_gap")) {
        const group = `${record.gap} (${record.basis})`;
        if (!gaps.has(group)) gaps.set(group, { reason: record.reason, inputs: 0, required: 0, examples: [] });
        const entry = gaps.get(group);
        entry.inputs += 1;
        if (record.required) entry.required += 1;
        if (entry.examples.length < CONFIG.explicit_gap_examples) entry.examples.push(where);
      }
    }
  }
  const bases = {};
  const omissions = {};
  for (const document of documents.values()) for (const record of document.members) {
    const basis = isRulingBasis(record.basis) ? "ruling" : record.basis.replace(/\(.*\)$/, "");
    bases[basis] = (bases[basis] ?? 0) + 1;
    if (record.if_omitted !== undefined) omissions[record.if_omitted.basis] = (omissions[record.if_omitted.basis] ?? 0) + 1;
  }
  return {
    operations: documents.size,
    inputs: kinds,
    required_inputs: requiredKinds,
    bases,
    omissions,
    rulings: allRulings(rulings).length,
    explicit_gaps: Object.fromEntries([...gaps].sort()),
    unreviewed: Object.fromEntries([...open].sort()),
  };
}
