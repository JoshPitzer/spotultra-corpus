import { publishedLabel, recordKind, rulingBasis } from "./published-labels.mjs";
import { fill } from "../shared/template.mjs";
import { collectionKey, isAdminPath, isParameter, leafPaths, parameterName, recordsAt, recordsOf, segmentsOf } from "./contract.mjs";
import { copy, fail } from "./files.mjs";
import { identityMemberFor, identitySource, lookupOf, nameContext, offsetPaging, prefixContext } from "./identity-sources.mjs";
import { listOf } from "./indexes.mjs";
import { collectionRuling, memberRuling, nameRuling, resourceRuling } from "./rulings.mjs";
import { ARRAY, CONFIG, DOT, IDENTITY_NAME, PARAMETERS, RELEASE_SWITCHES, SWAGGER } from "./settings.mjs";

export function fromRuling(row, context, input, options = {}) {
  row.used += 1;
  const basis = rulingBasis(row.id);
  const reason = row.reason;
  if (row.kind === recordKind("record_identity") || (row.kind === undefined && (row.collection_list || row.source))) {
    return { kind: recordKind("record_identity"), source: rulingSource(row, row.source, context, input, options), basis, reason };
  }
  if (row.kind === recordKind("record_same_record")) {
    const recordMember = row.source.record_prefix !== undefined
      ? `${row.source.record_prefix}${input.name}`
      : row.source.record_member;
    const source = { input: row.source.input, record_member: recordMember };
    if (row.source.when_anchor_absent !== undefined) source.when_anchor_absent = copy(row.source.when_anchor_absent);
    return { kind: recordKind("record_same_record"), source, basis, reason };
  }
  if (row.kind === recordKind("record_from_inputs")) return { kind: recordKind("record_from_inputs"), source: copy(row.source), basis, reason };
  if (row.kind === recordKind("record_fixed_values")) return { kind: recordKind("record_fixed_values"), source: copy(row.source), basis, reason };
  if (row.kind === recordKind("record_runtime")) {
    const source = { handled_by: row.handled_by };
    if (row.produced_by) source.produced_by = row.produced_by;
    if (row.returns) source.returns = row.returns;
    return { kind: recordKind("record_runtime"), source, basis, reason };
  }
  if (row.kind === recordKind("record_gap")) {
    const lookup = row.lookup === undefined ? undefined : lookupOf(row, context, input, options.records);
    return { kind: recordKind("record_gap"), gap: row.gap, ...(lookup === undefined ? {} : { lookup }), basis, reason };
  }
  if (row.kind === recordKind("record_person") || row.kind === recordKind("record_option")) {
    return {
      kind: row.kind, basis, reason,
      ...(row.accepts ? { accepts: copy(row.accepts) } : {}),
      ...(row.existing ? { existing: copy(row.existing) } : {}),
      ...(row.form ? { form: copy(row.form) } : {}),
      ...(row.lookup?.source ? { lookup: { source: rulingSource(row, row.lookup.source, context, input, options) } } : {}),
      ...(row.lookup?.any_of ? { lookup: { any_of: row.lookup.any_of.map((spec) => rulingSource(row, spec, context, input, options)) } } : {}),
      ...(row.default ? { default: personDefault(row, context, input, options) } : {}),
    };
  }
  fail("ruling_outcome_invalid", row.id);
}

// A person input's default: the value built from parts (inputs, literals and fields of one record
// of a list, the record whose identity is the value of identity_from), used only when the person
// states none and, with when, only when the sibling member was resolved through the named list.
function personDefault(row, context, input, options) {
  const spec = row.default;
  return {
    ...(spec.when ? { when: copy(spec.when) } : {}),
    record: { source: rulingSource(row, spec.record.source, context, input, options), identity_from: spec.record.identity_from },
    parts: copy(spec.parts),
    separator: spec.separator,
  };
}

// The identity source a ruling names: an identity input's own source, or the optional lookup of a person input.
export function rulingSource(row, spec, context, input, options = {}) {
  const { corpus, indexes, inputs } = context;
  let supplier;
  let records;
  if (row.collection_list && spec === row.source) {
    const list = listOf(indexes, corpus, row.collection_list);
    if (!list) fail("ruling_collection_without_list", row.id);
    supplier = corpus.operations.get(list.key);
    records = list.records;
  } else {
    supplier = corpus.operations.get(spec?.operation);
    if (!supplier) fail("ruling_supplier_missing", row.id);
    records = spec.records ? recordsAt(supplier.contract, spec.records) : recordsOf(supplier.contract);
  }
  if (!records) fail("ruling_supplier_not_list", row.id);
  const wanted = spec?.identity ?? identityMemberFor(records, singular(input.leaf, true));
  if (!wanted) fail("ruling_identity_member_unknown", row.id);
  const bindings = copy(spec?.context) ?? options.context ?? nameContext(inputs, supplier, input);
  const source = identitySource(context, supplier, records, wanted, bindings);
  if (spec?.match) source.match = copy(spec.match);
  if (row.scope_limitation) source.scope_limitation = row.scope_limitation;
  if (row.handed_over_by && spec === row.source) source.handed_over_by = copy(row.handed_over_by);
  if (spec?.composed) source.composed = copy(spec.composed);
  if (spec?.identity_part) source.identity_part = copy(spec.identity_part);
  return source;
}

const unreviewed = (gap, extra = {}) => ({ kind: recordKind("record_gap"), gap, basis: CONFIG.attribution.basis.unreviewed, ...extra });

export function classify(context, input) {
  const { rulings, op } = context;
  const contract = op.contract;
  const d = input.descriptor;

  const member = memberRuling(rulings, op.key, input.member);
  if (member) return fromRuling(member, context, input);

  if (d.fixed_value !== undefined) {
    return { kind: recordKind("record_fixed_values"), source: { fixed_value: d.fixed_value }, basis: CONFIG.attribution.basis.fixed_value };
  }

  if (input.section === PARAMETERS.path) {
    if (d.enum_ref !== undefined) return { kind: recordKind("record_fixed_values"), source: { enum_ref: d.enum_ref }, basis: CONFIG.attribution.basis.enum_ref };
    return pathIdentity(context, input);
  }

  if (input.section === PARAMETERS.query && RELEASE_SWITCHES.includes(input.name) && context.indexes.variantFlag.has(op.key)) {
    return { kind: recordKind("record_fixed_values"), source: { fixed_value: context.indexes.variantFlag.get(op.key) }, basis: CONFIG.attribution.basis.variant_flag };
  }

  if (input.section === PARAMETERS.query) {
    const paging = offsetPaging(contract);
    if (paging && (input.member === paging.top || input.member === paging.skip)) {
      return { kind: recordKind("record_runtime"), source: { handled_by: CONFIG.attribution.offset_handler }, basis: CONFIG.attribution.basis.offset_paging };
    }
  }

  if (d.enum_ref !== undefined) return { kind: recordKind("record_fixed_values"), source: { enum_ref: d.enum_ref }, basis: CONFIG.attribution.basis.enum_ref };
  if (d.items?.enum_ref !== undefined) {
    return { kind: recordKind("record_fixed_values"), source: { enum_ref: d.items.enum_ref, applies_to: publishedLabel("applies_to") }, basis: CONFIG.attribution.basis.enum_ref };
  }
  if (d.type === "boolean") return { kind: recordKind("record_fixed_values"), source: { values: [false, true] }, basis: CONFIG.attribution.basis.boolean };

  const named = nameRuling(rulings, input, contract.host);
  if (named) return fromRuling(named, context, input);

  if (input.section === PARAMETERS.header) return unreviewed(CONFIG.attribution.gap.header);

  if (input.section === PARAMETERS.query && contract.method === CONFIG.operations.list_method) {
    const filtered = listFilterEnum(contract, input);
    if (filtered) {
      return { kind: recordKind("record_fixed_values"), source: { enum_ref: filtered.enum_ref }, basis: fill(CONFIG.attribution.templates.list_filter_enum, { value: filtered.member }) };
    }
  }

  const identityLike = d.format === SWAGGER.uuidFormat || d.items?.format === SWAGGER.uuidFormat || IDENTITY_NAME.test(input.leaf);
  const resource = resourceRuling(rulings, input, contract.host, context.admin);
  if (resource) return fromRuling(resource, context, input);
  if (identityLike) return namedIdentity(context, input);

  return { kind: recordKind("record_person"), basis: CONFIG.attribution.basis.free_value };
}

function listFilterEnum(contract, input) {
  const records = recordsOf(contract);
  if (!records) return undefined;
  const camel = (name) =>
    name.split(DOT).map((part, index) => (index === 0 ? part : part[0].toUpperCase() + part.slice(1))).join("");
  for (const entry of leafPaths(records.members)) {
    if (entry.member.enum_ref === undefined || entry.name.includes(ARRAY)) continue;
    if (entry.name === input.name || camel(entry.name) === input.name) {
      return { enum_ref: entry.member.enum_ref, member: `${records.prefix}${entry.name}` };
    }
  }
  return undefined;
}

function pathIdentity(context, input) {
  const { corpus, indexes, rulings, op, segments } = context;
  const host = op.contract.host;
  const index = segments.indexOf(`{${input.name}}`);
  if (index < 0) fail("path_parameter_not_in_path", { op: op.key, member: input.member });
  const literalBefore = index > 0 && !isParameter(segments[index - 1]);
  const collection = literalBefore
    ? collectionKey(host, segments.slice(0, index))
    : `${host}|${segments.slice(0, index + 1).map((s) => (isParameter(s) ? s : s.toLowerCase())).join("/")}`;

  const ruled = collectionRuling(rulings, collection, input.name, op.key);
  if (ruled) {
    let options = {};
    if (literalBefore && ruled.source?.context === undefined) {
      const supplier = ruled.collection_list
        ? corpus.operations.get(listOf(indexes, corpus, ruled.collection_list)?.key)
        : corpus.operations.get(ruled.source?.operation);
      if (supplier && collectionKey(supplier.contract.host, segmentsOf(supplier.contract.path)) === collection) {
        options = { context: prefixContext(segments, supplier, index) };
      }
    }
    return fromRuling(ruled, context, input, options);
  }

  if (!literalBefore) return unreviewed(CONFIG.attribution.gap.path_collection, { collection });
  const list = listOf(indexes, corpus, collection);
  if (!list) return unreviewed(CONFIG.attribution.gap.path_collection, { collection });
  const identity = identityMemberFor(list.records, input.name);
  if (!identity) return unreviewed(CONFIG.attribution.gap.identity_member, { collection });
  const supplier = corpus.operations.get(list.key);
  return {
    kind: recordKind("record_identity"),
    source: identitySource(context, supplier, list.records, identity, prefixContext(segments, supplier, index)),
    basis: CONFIG.attribution.basis.path_collection_list,
  };
}

function singular(name, ruled = false) {
  for (const suffix of CONFIG.identity.plural_suffixes) {
    if ((!ruled || suffix.ruled) && name.endsWith(suffix.plural)) return name.slice(0, -suffix.plural.length) + suffix.singular;
  }
  return name;
}

export function namedIdentity(context, input) {
  const { corpus, indexes, op, inputs, admin } = context;
  const host = op.contract.host;
  const name = singular(input.leaf);
  const owners = [...(indexes.owners.get(name)?.values() ?? [])].filter(
    (owner) => owner.host === host && listOf(indexes, corpus, owner.key),
  );
  if (owners.length === 0) return unreviewed(CONFIG.attribution.gap.identity_name);
  const scoped = owners.filter((owner) => isAdminPath(`/${owner.segments.join("/")}`) === admin);
  let candidates = scoped.length ? scoped : owners;
  const available = new Set(inputs.map((i) => i.leaf));
  const parentsOf = (owner) => owner.segments.filter(isParameter).map(parameterName);
  const satisfied = candidates.filter((owner) => parentsOf(owner).every((parent) => available.has(parent)));
  if (satisfied.length) {
    const most = Math.max(...satisfied.map((owner) => parentsOf(owner).length));
    candidates = satisfied.filter((owner) => parentsOf(owner).length === most);
  } else if (candidates.length > 1) {
    const fewest = Math.min(...candidates.map((owner) => parentsOf(owner).length));
    candidates = candidates.filter((owner) => parentsOf(owner).length === fewest);
  }
  if (candidates.length !== 1) {
    return unreviewed(CONFIG.attribution.gap.identity_scope, { candidates: candidates.map((c) => c.key) });
  }
  const list = listOf(indexes, corpus, candidates[0].key);
  const identity = identityMemberFor(list.records, name);
  if (!identity) return unreviewed(CONFIG.attribution.gap.identity_member);
  const supplier = corpus.operations.get(list.key);
  return {
    kind: recordKind("record_identity"),
    source: identitySource(context, supplier, list.records, identity, nameContext(inputs, supplier, input)),
    basis: CONFIG.attribution.basis.identity_name_owner,
  };
}
