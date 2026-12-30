import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { isObject, isText, isTimestamp, matches, missingKeys } from "./fields.mjs";

function checkIdentity(problems, where, identity, config) {
  const allowed = Object.values(config.identity.values);
  if (!isObject(identity) || !allowed.includes(identity.execution_identity) || !Array.isArray(identity.authority) || !identity.authority.every(isObject)) {
    problems.add(where, "identity", fill(diagnostics.invalidIdentity, { allowed: allowed.join(", ") }));
  }
}

function checkConditions(problems, where, conditions, rules) {
  const { key, omittedFor } = rules.conditionValue;
  const valued = (condition) => (omittedFor.includes(condition.operator) ? condition[key] === undefined : condition[key] !== undefined);
  if (!Array.isArray(conditions) || !conditions.every((condition) => isObject(condition) && rules.condition.every((name) => condition[name] !== undefined) && valued(condition))) {
    problems.add(where, "conditions", fill(diagnostics.invalidConditions, { members: rules.condition.join(", "), key, operators: omittedFor.join(diagnostics.alternative) }));
  }
}

export function checkDerivation(problems, where, entry, existing, { config }) {
  const rules = config.request;
  for (const key of missingKeys(entry.provenance, rules.provenance)) problems.add(where, `provenance.${key}`, diagnostics.requiredText);
  if (isText(entry.provenance?.committed) && !isTimestamp(entry.provenance.committed, rules)) problems.add(where, "provenance.committed", fill(diagnostics.invalidTimestamp, { value: JSON.stringify(entry.provenance.committed) }));
  if (entry.since !== undefined) {
    if (!matches(entry.since, rules.commit)) problems.add(where, "since", diagnostics.commitRequired);
    if (!existing) problems.add(where, "since", diagnostics.existingSince);
  }
  if (entry.capability !== undefined && !matches(entry.capability, rules.capability)) problems.add(where, "capability", fill(diagnostics.invalidCapability, { value: JSON.stringify(entry.capability), pattern: rules.capability }));
  if (entry.identity !== undefined) checkIdentity(problems, where, entry.identity, config);
  if (entry.conditions !== undefined) checkConditions(problems, where, entry.conditions, rules);
}

export function checkUpstreamEntry(problems, where, entry, { config }) {
  for (const key of missingKeys(entry.upstream, config.request.upstream)) problems.add(where, `upstream.${key}`, diagnostics.requiredText);
  if (entry.label !== undefined && !matches(entry.label, config.request.label)) problems.add(where, "label", fill(diagnostics.invalidLabel, { value: JSON.stringify(entry.label), pattern: config.request.label }));
}
