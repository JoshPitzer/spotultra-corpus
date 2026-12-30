import { publishedLabel, recordKind } from "./published-labels.mjs";
import { fail, readJson } from "./files.mjs";
import { CONFIG, ORDERED, RULING_GROUPS, RULING_REPORT_ORDER } from "./settings.mjs";

function distinctScalars(values) {
  return Array.isArray(values) && values.length > 0 && values.every((value) => ["string", "number", "boolean"].includes(typeof value)) && new Set(values.map((value) => JSON.stringify(value))).size === values.length;
}

const refusalOutcomes = {
  http_status: Number.isSafeInteger,
  accepted_then_failed: (value) => value === publishedLabel("accepted_then_failed"),
};

const fitsOneForm = (forms, keys, value) => keys.length === 1 && Object.hasOwn(forms, keys[0]) && forms[keys[0]](value[keys[0]]);

const statedOutcomes = (row) => Object.keys(refusalOutcomes).filter((key) => row[key] !== undefined);

export function loadRulings(file, kinds) {
  const rulings = readJson(file);
  if (rulings.document !== CONFIG.corpus_inputs.rulings_document) fail("rulings_document", file);
  const unknownKeys = Object.keys(rulings).filter((key) => !["document", ...RULING_GROUPS].includes(key));
  if (unknownKeys.length) fail("rulings_key_unknown", unknownKeys);
  const missingGroups = RULING_GROUPS.filter((group) => !Array.isArray(rulings[group]));
  if (missingGroups.length) fail("rulings_group_missing", missingGroups);
  const ids = new Set();
  for (const group of RULING_GROUPS) {
    for (const row of rulings[group]) {
      if (row === null || typeof row !== "object" || Array.isArray(row)) fail("ruling_invalid", { group, row });
      if (!row.id || ids.has(row.id)) fail("ruling_id_invalid", row.id ?? row);
      if (typeof row.reason !== "string" || row.reason.length < CONFIG.minimum_ruling_reason_length) fail("ruling_reason_missing", row.id);
      if (row.kind !== undefined && !kinds.includes(row.kind)) fail("ruling_kind_invalid", row.id);
      ids.add(row.id);
      if (row.flags !== undefined && (typeof row.flags !== "string" || !/^[imsu]*$/.test(row.flags) || new Set(row.flags).size !== row.flags.length)) fail("ruling_flags_invalid", { id: row.id, flags: row.flags, allowed: "i, m, s, u" });
      if (row.pattern) row.regex = new RegExp(row.pattern, row.flags ?? "");
      if (row.name_pattern) row.nameRegex = new RegExp(row.name_pattern);
      if (row.member_pattern) row.memberRegex = new RegExp(row.member_pattern);
      row.used = 0;
    }
  }
  for (const row of rulings.handover_contexts ?? []) {
    if (typeof row.evidence !== "string" || row.evidence.length < CONFIG.handover_evidence_minimum) fail("handover_context_evidence_missing", row.id);
  }
  for (const row of rulings.handovers) {
    const stated = row.handed_over_by.filter((entry) => entry.record !== undefined);
    const fits = (record) => record !== null && typeof record === "object" && !Array.isArray(record) && Object.keys(record).length > 0 && Object.values(record).every((value) => typeof value === "string" && value.length > 0);
    if (stated.length && (stated.length !== row.handed_over_by.length || !stated.every((entry) => fits(entry.record)))) fail("handover_record_invalid", row.id);
  }
  for (const row of rulings.match_filters ?? []) {
    const texts = [row.input, row.between, row.after, row.join];
    const escapes = Array.isArray(row.escape) && row.escape.every((entry) => typeof entry?.text === "string" && entry.text.length > 0 && typeof entry.as === "string" && entry.as.length > 0);
    if (!Array.isArray(row.collections) || !row.collections.length || texts.some((text) => typeof text !== "string" || text.length === 0) || !escapes) fail("match_filter_ruling_invalid", row.id);
  }
  for (const group of RULING_GROUPS) {
    for (const row of rulings[group]) {
      if (row.lookup?.source === undefined && row.lookup?.any_of === undefined) continue;
      const keys = Object.keys(row.lookup);
      const valueCondition = group === "condition_resources" && row.compare === "value";
      const specs = row.lookup.any_of ?? [row.lookup.source];
      const named = (spec) => spec !== null && typeof spec === "object" && typeof spec.operation === "string";
      const fits = row.lookup.any_of === undefined ? true : Array.isArray(row.lookup.any_of) && row.lookup.any_of.length >= 2 && row.kind === recordKind("record_person");
      if ((row.kind !== recordKind("record_person") && !valueCondition) || keys.length !== 1 || !fits || !specs.every(named)) fail("person_lookup_ruling_invalid", row.id);
    }
  }
  for (const group of RULING_GROUPS) {
    for (const row of rulings[group]) {
      const personRow = row.kind === recordKind("record_person");
      if (row.default === undefined || (!personRow && (row.default === null || typeof row.default !== "object"))) continue;
      const d = row.default;
      const part = (p) => typeof p === "string" ? p.length > 0 : p !== null && typeof p === "object" && (typeof p.literal === "string" || typeof p.field === "string");
      const fits = group === "members" && row.kind === recordKind("record_person") && d !== null && typeof d === "object"
        && typeof d.record?.source?.operation === "string" && typeof d.record?.identity_from === "string"
        && Array.isArray(d.parts) && d.parts.length > 0 && d.parts.every(part) && typeof d.separator === "string"
        && (d.when === undefined || (typeof d.when?.member === "string" && typeof d.when?.resolved_by === "string"));
      if (!fits) fail("person_default_ruling_invalid", row.id);
    }
  }
  for (const row of rulings.members ?? []) {
    if (row.alone === undefined) continue;
    if (row.kind !== recordKind("record_fixed_values") || !distinctScalars(row.alone)) fail("alone_ruling_invalid", row.id);
  }
  for (const row of rulings.resources ?? []) {
    if (row.lookup === undefined) continue;
    const lists = row.lookup.lists;
    if (row.kind !== recordKind("record_gap") || typeof row.lookup.sibling !== "string" || lists === null || typeof lists !== "object" || !Object.keys(lists).length) fail("lookup_ruling_invalid", row.id);
  }
  const requirements = (list) => Array.isArray(list) && list.length > 0 && list.every((entry) => typeof entry?.member === "string" && Array.isArray(entry.values) && entry.values.length > 0);
  for (const row of rulings.record_rules ?? []) {
    const stated = [row.requires, row.excludes].filter((list) => list !== undefined);
    if (typeof row.operation !== "string" || typeof row.member !== "string" || !stated.length || !stated.every(requirements)) fail("record_rule_ruling_invalid", row.id);
  }
  for (const row of rulings.held_records ?? []) {
    const entries = Array.isArray(row.held_by) && row.held_by.length > 0 && row.held_by.every((entry) => entry !== null && typeof entry === "object" && !Array.isArray(entry));
    if (typeof row.operation !== "string" || typeof row.member !== "string" || !entries) fail("held_records_ruling_invalid", row.id);
  }
  for (const row of rulings.sign_in_names ?? []) {
    const named = Array.isArray(row.operations) && row.operations.length > 0 && row.operations.every((operation) => typeof operation === "string");
    if (typeof row.operation !== "string" || typeof row.member !== "string" || typeof row.for !== "string" || !named) fail("sign_in_name_ruling_invalid", row.id);
  }
  for (const row of rulings.value_names ?? []) {
    const names = row.names !== null && typeof row.names === "object" && !Array.isArray(row.names) ? Object.values(row.names) : [];
    const named = (list) => Array.isArray(list) && list.length > 0 && list.every((name) => typeof name === "string" && name.length > 0);
    if (!Array.isArray(row.enums) || !row.enums.length || !row.enums.every(Number.isInteger) || !names.length || !names.every(named)) fail("value_name_ruling_invalid", row.id);
  }
  for (const row of rulings.condition_resources ?? []) {
    if (row.match !== undefined && (row.match !== false || row.compare !== "value")) fail("condition_match_ruling_invalid", row.id);
    if (row.values === undefined && row.names === undefined) continue;
    const scalars = Array.isArray(row.values) && row.values.length > 0 && row.values.every((value) => ["string", "number", "boolean"].includes(typeof value));
    const named = row.names === undefined || row.names !== null && typeof row.names === "object" && Object.entries(row.names).every(([value, names]) => scalars && row.values.some((allowed) => String(allowed) === value) && Array.isArray(names) && names.length > 0 && names.every((name) => typeof name === "string" && name.length > 0));
    if (!scalars || !named || row.exclude !== undefined || row.compare !== undefined) fail("condition_values_ruling_invalid", row.id);
  }
  for (const row of rulings.stated_text ?? []) {
    if (typeof row.pattern !== "string" || row.pattern.length === 0) fail("stated_text_pattern_missing", row.id);
    if (row.compare !== undefined && !ORDERED.text_compare.includes(row.compare)) fail("stated_text_compare_invalid", { id: row.id, compare: publishedLabel("compare", row.compare), allowed: ORDERED.text_compare });
  }
  const histories = new Set();
  for (const row of rulings.list_history) {
    const key = JSON.stringify([row.operation, row.records]);
    if (histories.has(key)) fail("list_history_duplicate", row.id);
    histories.add(key);
    const fields = row.timestamps;
    const cap = row.coverage?.complete_below;
    if (!Array.isArray(fields) || !fields.length || new Set(fields).size !== fields.length ||
        !fields.every((field) => typeof field === "string" && field.length) ||
        !fields.includes(row.ordering?.member) || !row.coverage || !row.comparison ||
        (row.coverage.retained_from !== undefined && !fields.includes(row.coverage.retained_from)) ||
        (cap !== undefined && (!Number.isSafeInteger(cap) || cap < 1))) fail("list_history_invalid", row.id);
  }
  const markers = CONFIG.list_keys.undecided_reason_markers;
  for (const row of rulings.list_names ?? []) {
    const texts = [row.operation, row.records];
    const members = (list) => Array.isArray(list) && list.length > 0 && list.every((member) => typeof member === "string" && member.length > 0) && new Set(list).size === list.length;
    const key = row.key === undefined || row.key === null || members(row.key);
    const name = row.name === null || (typeof row.name === "string" && row.name.length > 0);
    if (texts.some((text) => typeof text !== "string" || text.length === 0) || row.identity !== undefined || !key || !name) fail("list_name_ruling_invalid", row.id);
    if (row.own_id !== undefined && (!members(row.own_id) || row.key === undefined || row.key?.length === 1)) fail("list_own_id_ruling_invalid", row.id);
    if (row.key === null && !markers.every((marker) => row.reason.includes(marker))) fail("list_key_undecided_reason_missing", { id: row.id, markers });
  }
  for (const row of rulings.restated_inputs ?? []) {
    const texts = [row.records, row.member, row.input];
    const operations = Array.isArray(row.operations) && row.operations.length > 0 && row.operations.every((operation) => typeof operation === "string" && operation.length > 0);
    if (!operations || texts.some((text) => typeof text !== "string" || text.length === 0)) fail("restated_input_ruling_invalid", row.id);
  }
  for (const row of rulings.service_refusals ?? []) {
    const texts = [row.operation, row.member, row.error_code, row.correction, row.evidence];
    if (texts.some((text) => typeof text !== "string" || text.length === 0) || !distinctScalars(row.values) || !fitsOneForm(refusalOutcomes, statedOutcomes(row), row)) fail("service_refusal_ruling_invalid", row.id);
  }
  const sentence = new RegExp(CONFIG.prose.sentence_boundary);
  const statementForms = {
    value: () => true,
    from: (value) => typeof value === "string" && value.length > 0,
    effect: (value) => typeof value === "string" && value.length > 0 && !sentence.test(value),
    documented: (value) => value === publishedLabel("omission_documented"),
  };
  const digest = new RegExp(CONFIG.omissions.review_digest.pattern);
  const reviewed = (map, operations) => map !== null && typeof map === "object" && !Array.isArray(map) && Object.entries(map).every(([operation, value]) => operations(operation) && typeof value === "string" && digest.test(value));
  for (const row of rulings.omissions) {
    const statement = row.if_omitted;
    const forms = statement !== null && typeof statement === "object" && !Array.isArray(statement) ? Object.keys(statement) : [];
    const operations = Array.isArray(row.operations) && row.operations.length > 0 && row.operations.every((operation) => typeof operation === "string" && operation.length > 0) && new Set(row.operations).size === row.operations.length;
    const stated = fitsOneForm(statementForms, forms, statement);
    const quoted = (typeof row.evidence === "string" && row.evidence.length > 0) || (forms[0] === "documented" && row.evidence === undefined);
    if (!operations || typeof row.member !== "string" || row.member.length === 0 || !quoted || !stated || !reviewed(row.reviewed, (operation) => row.operations.includes(operation))) fail("omission_ruling_invalid", row.id);
  }
  for (const row of rulings.list_reach) {
    if (!reviewed(row.reviewed, (operation) => operation.length > 0)) fail("reach_ruling_invalid", row.id);
  }
  const statedOmissions = new Set();
  for (const row of rulings.omissions) {
    for (const operation of row.operations) {
      const key = JSON.stringify([operation, row.member]);
      if (statedOmissions.has(key)) fail("omission_ruling_duplicate", { id: row.id, operation, member: row.member });
      statedOmissions.add(key);
    }
  }
  return rulings;
}

export const allRulings = (rulings) => RULING_REPORT_ORDER.flatMap((group) => rulings[group] ?? []);

export function serviceRefusals(rulings, key) {
  return (rulings.service_refusals ?? []).filter((row) => row.operation === key).map((row) => {
    row.used += 1;
    return { member: row.member, values: row.values, ...Object.fromEntries(statedOutcomes(row).map((outcome) => [outcome, row[outcome]])), error_code: row.error_code, correction: row.correction, evidence: row.evidence };
  });
}

export function nameRuling(rulings, input, host) {
  return (rulings.names ?? []).find(
    (row) =>
      row.section === input.section &&
      (row.host === undefined || row.host === host) &&
      (row.regex ? row.regex.test(input.leaf) : row.name === input.leaf),
  );
}

export function memberRuling(rulings, key, member) {
  return (rulings.members ?? []).find(
    (row) =>
      (row.operation === key || (row.operations ?? []).includes(key)) &&
      (row.member === member ||
        (row.memberRegex !== undefined && row.memberRegex.test(member)) ||
        (row.members ?? []).includes(member) ||
        (row.member_prefixes ?? []).some((prefix) => member.startsWith(prefix))),
  );
}

export function collectionRuling(rulings, collection, parameter, key) {
  return (rulings.collections ?? []).find(
    (row) =>
      row.collection === collection &&
      (row.parameter === undefined || row.parameter === parameter) &&
      (row.operations === undefined || row.operations.includes(key)),
  );
}

export function resourceRuling(rulings, input, host, admin) {
  return (rulings.resources ?? []).find(
    (row) =>
      (row.name !== undefined
        ? row.name === input.leaf
        : row.names !== undefined
          ? row.names.includes(input.leaf)
          : row.nameRegex.test(input.name)) &&
      (row.section === undefined || row.section === input.section) &&
      (row.host === undefined || row.host === host) &&
      (row.scope === undefined || row.scope === (admin ? CONFIG.input_format.ruling_scopes.admin : CONFIG.input_format.ruling_scopes.non_admin)),
  );
}
