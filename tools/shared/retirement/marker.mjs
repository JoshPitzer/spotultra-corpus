import { readFileSync } from "node:fs";
import { fill } from "../template.mjs";

let shippedMessages;

function messagesFor(rules) {
  if (rules.messages !== undefined) return rules.messages;
  shippedMessages ??= JSON.parse(readFileSync(new URL("./config.json", import.meta.url), "utf8")).retirement.messages;
  return shippedMessages;
}

const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

const isBlank = (value) => typeof value !== "string" || value.trim() === "";

function isCalendarDate(value, pattern) {
  if (typeof value !== "string" || !new RegExp(pattern).test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}

const unknownKeys = (value, allowed, code, prefix, problem) =>
  Object.keys(value)
    .filter((key) => !allowed.includes(key))
    .map((key) => problem(code, `${prefix}${key}`));

function removedOnProblems(marker, { rules, problem }) {
  const field = rules.fields.removed_on;
  if (!Object.hasOwn(marker, field)) return [problem("retired_removed_on_missing", field)];
  const value = marker[field];
  if (value === null || isCalendarDate(value, rules.date)) return [];
  return [problem("retired_removed_on_invalid", field, { value: JSON.stringify(value) })];
}

function evidenceProblems(marker, { rules, problem }) {
  const field = rules.fields.evidence;
  if (!Object.hasOwn(marker, field)) return [problem("retired_evidence_missing", field)];
  return isBlank(marker[field]) ? [problem("retired_evidence_blank", field)] : [];
}

function targetProblems(target, field, context) {
  const { problem } = context;
  const key = context.planeId(target);
  if (key === null) return [problem("retired_replacement_operation_invalid", field, { value: JSON.stringify(target) })];
  if (key === context.self) return [problem("retired_replacement_self", field, { key })];
  if (!context.isIndexed(key)) return [problem("retired_replacement_unknown", field, { key })];
  if (context.isRetired(key)) return [problem("retired_replacement_retired", field, { key })];
  return [];
}

function entryProblems(entry, position, context) {
  const { problem } = context;
  const { replacement_fields: fields } = context.rules;
  const prefix = `${context.rules.fields.replaced_by}[${position}]`;
  if (!isRecord(entry)) return [problem("retired_replacement_malformed", prefix)];
  const when = Object.hasOwn(entry, fields.when) && isBlank(entry[fields.when])
    ? [problem("retired_replacement_when_blank", `${prefix}.${fields.when}`)]
    : [];
  return [
    ...unknownKeys(entry, Object.values(fields), "retired_replacement_key_unknown", `${prefix}.`, context.problem),
    ...targetProblems(entry[fields.operation], `${prefix}.${fields.operation}`, context),
    ...when,
  ];
}

function duplicateProblems(entries, context) {
  const { problem } = context;
  const { fields, replacement_fields: entryFields } = context.rules;
  const seen = new Set();
  return entries.flatMap((entry, position) => {
    const key = isRecord(entry) ? context.planeId(entry[entryFields.operation]) : null;
    if (key === null) return [];
    const repeated = seen.has(key);
    seen.add(key);
    return repeated ? [problem("retired_replacement_duplicate", `${fields.replaced_by}[${position}]`, { key })] : [];
  });
}

function replacedByProblems(entries, context) {
  const { problem } = context;
  const field = context.rules.fields.replaced_by;
  if (!Array.isArray(entries)) return [problem("retired_replaced_by_malformed", field)];
  if (!entries.length) return [problem("retired_replaced_by_empty", field)];
  return [...entries.flatMap((entry, position) => entryProblems(entry, position, context)), ...duplicateProblems(entries, context)];
}

function noReplacementProblems(value, { rules, problem }) {
  const field = rules.fields.no_replacement;
  const reason = rules.no_replacement_fields.reason;
  if (!isRecord(value)) return [problem("retired_no_replacement_malformed", field)];
  return [
    ...unknownKeys(value, Object.values(rules.no_replacement_fields), "retired_no_replacement_key_unknown", `${field}.`, problem),
    ...(isBlank(value[reason]) ? [problem("retired_no_replacement_reason_blank", `${field}.${reason}`)] : []),
  ];
}

function replacementProblems(marker, context) {
  const { problem } = context;
  const { replaced_by: replacedBy, no_replacement: noReplacement } = context.rules.fields;
  const replaced = Object.hasOwn(marker, replacedBy);
  const unreplaced = Object.hasOwn(marker, noReplacement);
  if (replaced && unreplaced) return [problem("retired_replacement_conflict", "", { replacedBy, noReplacement })];
  if (replaced) return replacedByProblems(marker[replacedBy], context);
  if (unreplaced) return noReplacementProblems(marker[noReplacement], context);
  return [problem("retired_replacement_unstated", "", { replacedBy, noReplacement })];
}

export function markerProblems(marker, context) {
  const messages = messagesFor(context.rules);
  const problem = (code, field, values = {}) => ({ code, field, message: fill(messages[code], values) });
  const validation = { ...context, problem };
  if (!isRecord(marker)) return [problem("retired_malformed", "")];
  return [
    ...unknownKeys(marker, Object.values(context.rules.fields), "retired_key_unknown", "", problem),
    ...removedOnProblems(marker, validation),
    ...evidenceProblems(marker, validation),
    ...replacementProblems(marker, validation),
  ];
}

export function replacementsOf(marker, rules) {
  const entries = isRecord(marker) ? marker[rules.fields.replaced_by] : undefined;
  return Array.isArray(entries) ? entries.filter(isRecord).map((entry) => entry[rules.replacement_fields.operation]).filter((value) => typeof value === "string") : [];
}
