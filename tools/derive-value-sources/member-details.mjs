import { publishedLabel, recordKind, rulingBasis } from "./published-labels.mjs";
import { fill } from "../shared/template.mjs";
import { recordMember, recordsFromPath } from "./contract.mjs";
import { copy, fail } from "./files.mjs";
import { personSources } from "./record-sources.mjs";
import { ARRAY, CONFIG, DOT } from "./settings.mjs";
import { compactText, describeInput, describedName, valueSetKey } from "./source-specs.mjs";

const LIMIT = new RegExp(CONFIG.prose.cardinality, "i");

export function completeMany(spec, rulings, key, inputs, members) {
  const inputByMember = new Map(inputs.map((input) => [input.member, input]));
  for (const record of members) {
    if (record.kind !== recordKind("record_identity")) continue;
    const input = inputByMember.get(record.member);
    const scalarList = input.descriptor.type === "array";
    if (!scalarList && !input.array) continue;
    const container = scalarList ? input.descriptor : input.array.descriptor;
    const many = {
      element: scalarList ? CONFIG.records_text.scalar_element : fill(CONFIG.records_text.object_element, { array: input.array.name, marker: ARRAY, member: record.member.split(ARRAY + DOT).pop() }),
      fill: record.source.paging?.by === publishedLabel("paging", "first-page-only") ? publishedLabel("fill", "named") : publishedLabel("fill", "either"),
    };
    const limit = (rulings.element_limits ?? []).find((row) => row.operation === key && row.members.includes(record.member));
    let limitUsed = false;
    if (limit?.requires) {
      record.records = { requires: copy(limit.requires), basis: rulingBasis(limit.id), reason: limit.reason };
      limitUsed = true;
    }
    if (container.max_items !== undefined) {
      many.max_items = container.max_items;
      many.max_items_basis = "contract";
    } else if (limit && limit.max_items !== undefined) {
      limitUsed = true;
      many.max_items = limit.max_items;
      many.max_items_basis = rulingBasis(limit.id);
      many.max_items_evidence = limit.evidence;
      if (limit.members.length > 1) many.max_items_shared_with = limit.members.filter((m) => m !== record.member);
    } else {
      const text = describeInput(spec, scalarList ? input : { ...input, name: input.array.name, section: "body" });
      const evidence = text && text.replace(/\s+/g, " ");
      const found = evidence && LIMIT.exec(evidence);
      if (found) {
        many.max_items = Number(found[1].replaceAll(CONFIG.prose.cardinality_group_separator, ""));
        many.max_items_basis = "evidence";
        many.max_items_evidence = evidence.slice(0, CONFIG.array_cardinality_evidence_limit);
      }
    }
    if (limit && limit.max_items === undefined) limitUsed = true;
    if (limitUsed) limit.used += 1;
    record.many = many;
  }
}

export function completeRecordRules(rulings, key, members) {
  for (const row of rulings.record_rules ?? []) {
    if (row.operation !== key) continue;
    const record = members.find((candidate) => candidate.member === row.member && candidate.kind === recordKind("record_identity"));
    if (!record) fail("record_rule_member_not_identity", row.id);
    record.records = {
      ...(row.requires === undefined && record.records?.requires === undefined ? {} : { requires: [...(record.records?.requires ?? []), ...copy(row.requires ?? [])] }),
      ...(row.excludes === undefined ? {} : { excludes: copy(row.excludes) }),
      basis: rulingBasis(row.id),
      reason: row.reason,
    };
    row.used += 1;
  }
}

// held_by names an earlier list whose records are this identity's own records under another
// collection: a plan that already selected them there takes them from it instead of reading the
// source list again. Each entry is ruled per operation and input, with the ruling as its basis.
export function completeHeldRecords(rulings, key, members) {
  for (const row of rulings.held_records ?? []) {
    if (row.operation !== key) continue;
    const record = members.find((candidate) => candidate.member === row.member && candidate.kind === recordKind("record_identity"));
    if (!record) fail("held_records_member_not_identity", row.id);
    record.source.held_by = [
      ...(record.source.held_by ?? []),
      ...row.held_by.map((entry) => ({ ...copy(entry), basis: rulingBasis(row.id), reason: row.reason })),
    ];
    row.used += 1;
  }
}

export function completeSignInNames(rulings, key, members) {
  for (const row of rulings.sign_in_names ?? []) {
    if (row.operation !== key) continue;
    const record = members.find((candidate) => candidate.member === row.member && candidate.kind === recordKind("record_gap") && candidate.lookup !== undefined);
    if (!record) fail("sign_in_name_member_not_lookup_gap", row.id);
    record.sign_in_name = { for: row.for, operations: [...row.operations], basis: rulingBasis(row.id) };
    row.used += 1;
  }
}

export function valueNames(corpus, rulings, enumRef) {
  const names = {};
  const add = (value, name) => {
    const held = names[value] ?? [];
    if (!held.some((other) => compactText(other) === compactText(name))) names[value] = [...held, name];
  };
  const values = corpus.enumKnownValues.get(enumRef) ?? [];
  const described = corpus.describedValues.get(valueSetKey(values));
  for (const value of values) {
    const name = describedName(String(value), described?.get(String(value)));
    if (name !== undefined) add(String(value), name);
  }
  for (const row of rulings.value_names ?? []) {
    if (!row.enums.includes(enumRef)) continue;
    for (const [value, list] of Object.entries(row.names)) for (const name of list) add(value, name);
    row.used += 1;
  }
  return Object.keys(names).length ? names : undefined;
}

export function completeValueNames(corpus, rulings, members) {
  for (const record of members) {
    if (record.kind !== recordKind("record_fixed_values") || record.source?.enum_ref === undefined) continue;
    const names = valueNames(corpus, rulings, record.source.enum_ref);
    if (names) record.meanings = { ...(record.meanings ?? {}), ...names };
  }
}

export function completeEncoded(corpus, inputs, members) {
  const inputByMember = new Map(inputs.map((input) => [input.member, input]));
  for (const record of members) {
    if (record.kind !== recordKind("record_person") || inputByMember.get(record.member).descriptor.type !== "string") continue;
    const sibling = inputByMember.get(`${record.member}${CONFIG.encoded.sibling_suffix}`);
    const allowed = sibling?.descriptor.enum_ref === undefined ? [] : corpus.enumKnownValues.get(sibling.descriptor.enum_ref) ?? [];
    for (const encoding of CONFIG.encoded.encodings) {
      const stating = new RegExp(encoding.value_pattern, "i");
      const values = allowed.filter((value) => typeof value === "string" && stating.test(value));
      if (!values.length) continue;
      record.encoded = { as: encoding.as, when: { member: sibling.member, values } };
      break;
    }
  }
}

export function completeContexts(inputs, members, choices) {
  const required = new Map(inputs.map((input) => [input.member, input.required]));
  const branchRequired = (from, consumer) =>
    choices.some((choice) => choice.branches.some((b) => b.required.includes(from) && b.members.includes(consumer)));
  for (const record of members) {
    const sources = record.kind === recordKind("record_identity") ? [record.source] : personSources(record);
    for (const binding of sources.flatMap((source) => source.context ?? [])) {
      if (binding.from === undefined || required.get(binding.from) !== false) continue;
      if (binding.when_absent !== undefined) continue;
      if (binding.fallback !== undefined) binding.when_absent = publishedLabel("when_absent", "fallback");
      else if (branchRequired(binding.from, record.member)) binding.when_absent = publishedLabel("when_absent", "branch-required");
      else binding.when_absent = publishedLabel("when_absent", "resolve-independently");
    }
  }
}

export function completeSameRecords(corpus, inputs, members) {
  const inputByMember = new Map(inputs.map((input) => [input.member, input]));
  for (const record of members) {
    if (record.kind !== recordKind("record_same_record")) continue;
    const anchorInput = inputByMember.get(record.source.input);
    const anchor = members.find((m) => m.member === record.source.input);
    if (anchorInput && !anchorInput.required && record.source.when_anchor_absent === undefined) {
      record.source.when_anchor_absent = publishedLabel("anchor_absent");
    }
    const consumerEnum = inputByMember.get(record.member)?.descriptor.enum_ref;
    if (consumerEnum === undefined || anchor?.kind !== recordKind("record_identity")) continue;
    const supplier = corpus.operations.get(anchor.source.operation);
    const records = recordsFromPath(supplier.contract, anchor.source.records);
    const from = records && record.source.record_member.startsWith(records.prefix)
      ? recordMember(records, record.source.record_member.slice(records.prefix.length))
      : undefined;
    if (from?.enum_ref !== consumerEnum) record.source.allowed = { enum_ref: consumerEnum };
  }
}
