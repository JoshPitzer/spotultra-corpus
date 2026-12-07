import { rulingBasis } from "./published-labels.mjs";
import { ARRAY, CONFIG, DOT } from "./settings.mjs";
import { copy } from "./files.mjs";

const choiceScopeOf = (scope) => ({ member: `body:${scope.path}`, values: [...scope.values] });

export function choicesOf(rulings, op, inputs, corpus) {
  const choices = [];
  const at = (memberPath) => (memberPath.includes(DOT) ? `body:${memberPath.slice(0, memberPath.lastIndexOf(DOT))}` : "body:");
  const expand = (member) => {
    const exact = inputs.filter((i) => i.member === `body:${member}`).map((i) => i.member);
    return exact.length ? exact : inputs.filter((i) => i.member.startsWith(`body:${member}${ARRAY}`) || i.member.startsWith(`body:${member}${DOT}`)).map((i) => i.member);
  };
  for (const d of op.contract.body?.discriminators ?? []) {
    const selector = inputs.find((i) => i.member === `body:${d.path}`);
    const listed = new Set(d.branches.map((b) => b.value));
    // Only the enum's current values become empty branches: a deprecated value stays valid but is not offered as a choice.
    const unlisted = (corpus.enumValues.get(selector?.descriptor.enum_ref) ?? []).filter((v) => !listed.has(v));
    choices.push({
      at: at(d.path),
      choose: CONFIG.choices.cardinality.one,
      applies: selector?.required ? CONFIG.choices.required : CONFIG.choices.optional,
      ...(d.scope ? { scope: choiceScopeOf(d.scope) } : {}),
      selected_by: { member: `body:${d.path}`, ownership: d.ownership },
      branches: [...d.branches, ...unlisted.map((value) => ({ value, members: [], required: [] }))].map((b) => ({
        value: b.value,
        members: b.members.flatMap(expand),
        required: b.required.flatMap((m) => {
          const all = expand(m);
          const own = inputs.filter((i) => all.includes(i.member) && i.descriptor.required === true).map((i) => i.member);
          return all.length === 1 ? all : own;
        }),
      })),
      basis: CONFIG.attribution.basis.discriminators,
    });
  }
  for (const row of rulings.choices ?? []) {
    if (!row.operations.includes(op.key)) continue;
    row.used += 1;
    choices.push({
      at: row.at,
      choose: row.choose,
      applies: row.applies ?? CONFIG.choices.required,
      selected_by: CONFIG.choices.ruled_selector,
      branches: row.branches.map((b) => ({
        name: b.name,
        members: b.prefix ? inputs.filter((i) => i.member.startsWith(b.prefix)).map((i) => i.member) : copy(b.members),
        required: copy(b.required),
      })),
      basis: rulingBasis(row.id),
      reason: row.reason,
    });
  }
  return choices;
}
