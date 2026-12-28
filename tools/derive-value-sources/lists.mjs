import { publishedLabel, recordKind, rulingBasis } from "./published-labels.mjs";
import { rulingSource } from "./classification.mjs";
import { fromRuling, namedIdentity } from "./classification.mjs";
import { conditionPaths, inputsOf, isAdminPath, leafOf, leafPaths, recordMember, segmentsOf } from "./contract.mjs";
import { copy } from "./files.mjs";
import { conditionRuling, identitySource, pagingOf, scopeOf, statedText, supplierPathParameters } from "./identity-sources.mjs";
import { valueNames } from "./member-details.mjs";
import { nameRuling, resourceRuling } from "./rulings.mjs";
import { ARRAY, CONFIG, DOT, IDENTITY_NAME, ORDERED, PARAMETERS, SWAGGER, TEXT_COMPARE } from "./settings.mjs";
import { describeInput, onRequestMembers, unreturnedArrays } from "./source-specs.mjs";

const gapResource = (outcome) => ({ gap: outcome.gap ?? outcome.kind, ...(outcome.lookup === undefined ? {} : { lookup: outcome.lookup }), basis: outcome.basis });

function conditionResource(context, records, entry) {
  const { rulings, op } = context;
  const input = {
    member: `${records.prefix}${entry.name}`, section: "body", name: entry.name, leaf: leafOf(entry.name),
    descriptor: entry.member, required: false,
  };
  const ruled = conditionRuling(rulings, op, records, entry);
  if (ruled) {
    const outcome = fromRuling(ruled, context, input, { records });
    return outcome.kind === recordKind("record_identity")
      ? { ...outcome.source, basis: outcome.basis }
      : gapResource(outcome);
  }
  const named = nameRuling(rulings, input, op.contract.host);
  if (named && named.kind === recordKind("record_gap")) { named.used += 1; return { gap: named.gap, basis: rulingBasis(named.id) }; }
  const resource = resourceRuling(rulings, input, op.contract.host, context.admin);
  if (resource) {
    const outcome = fromRuling(resource, context, input, { records });
    return outcome.kind === recordKind("record_identity") ? { ...outcome.source, basis: outcome.basis } : gapResource(outcome);
  }
  const derived = namedIdentity(context, input);
  if (derived.kind === recordKind("record_identity")) return { ...derived.source, basis: derived.basis };
  return { unresolved: derived.gap };
}

function completeResourceContext(resource, context) {
  const supplier = context.corpus.operations.get(resource.operation);
  const required = new Map(context.inputs.map((i) => [i.member, i.required]));
  const bindings = resource.context ?? [];
  for (const binding of bindings) {
    if (binding.from !== undefined && required.get(binding.from) === false && binding.when_absent === undefined) {
      binding.when_absent = publishedLabel("when_absent", binding.fallback !== undefined ? "fallback" : "resolve-independently");
    }
  }
  for (const name of supplierPathParameters(supplier)) {
    if (!bindings.some((b) => b.input === `${PARAMETERS.path}:${name}`)) {
      bindings.push({ input: `${PARAMETERS.path}:${name}`, when_absent: publishedLabel("when_absent", "resolve-independently") });
    }
  }
  if (bindings.length) resource.context = bindings;
}

function bindSiblingScope(resource, records, entry) {
  const at = entry.name.lastIndexOf(DOT);
  if (at < 0 || entry.name.includes(ARRAY)) return;
  const enclosing = entry.name.slice(0, at + DOT.length);
  for (const binding of resource.context ?? []) {
    if (binding.from === undefined) continue;
    const sibling = `${enclosing}${binding.input.slice(binding.input.indexOf(":") + 1)}`;
    if (sibling === entry.name || !recordMember(records, sibling)) continue;
    delete binding.from;
    delete binding.when_absent;
    delete binding.fallback;
    binding.from_member = `${records.prefix}${sibling}`;
  }
}

export function showOf(records, conditions, name, ownName) {
  const full = (member) => `${records.prefix}${member}`;
  if (name !== null && ownName !== null) return [full(name)];
  const outsideArrays = (role) => conditions.filter((c) => c.compare === publishedLabel("compare", role) && !c.member.slice(records.prefix.length).includes(ARRAY)).map((c) => c.member);
  const show = [...new Set([
    ...(recordMember(records, CONFIG.identity.canonical_member) ? [full(CONFIG.identity.canonical_member)] : []),
    ...outsideArrays("fixed_values"),
    ...outsideArrays("value"),
  ])];
  if (name !== null) return [full(name), ...show.filter((member) => member !== full(name))];
  if (!show.length) {
    const first = leafPaths(records.members).find((e) => !e.name.includes(DOT) && !["object", "array"].includes(e.member.type));
    if (first) show.push(full(first.name));
  }
  return show;
}

export function keyCondition(rulings, supplier, records, named) {
  const [member] = named.key;
  const basis = CONFIG.attribution.basis.list_key;
  const context = supplierPathParameters(supplier).map((name) => ({ input: `${PARAMETERS.path}:${name}`, from: `${PARAMETERS.path}:${name}` }));
  const source = identitySource({ rulings }, supplier, records, member.slice(records.prefix.length), context);
  return {
    member, compare: publishedLabel("compare", "identity"),
    resource: { ...source, name: named.name, match_on: [...named.match_on], basis },
    applied: publishedLabel("applied", "after-reading"), basis,
  };
}

const knownValues = (corpus, { enum_ref: enumRef, values }) => (enumRef === undefined ? values : corpus.enumKnownValues.get(enumRef)) ?? [];

function takesEveryValue(corpus, inputs, filter, condition) {
  const record = inputs.find((input) => input.member === filter);
  if (condition.compare !== publishedLabel("compare", "fixed_values") || record?.kind !== recordKind("record_fixed_values")) return true;
  const taken = new Set(knownValues(corpus, record.source));
  return knownValues(corpus, condition).every((value) => taken.has(value));
}

export function listEntry(corpus, indexes, rulings, supplier, records, specs, members) {
  const spec = specs.get(supplier.key);
  const context = {
    corpus, indexes, rulings, specs, op: supplier, inputs: inputsOf(supplier.contract),
    segments: segmentsOf(supplier.contract.path), admin: isAdminPath(supplier.contract.path),
  };
  const query = new Set((supplier.contract[PARAMETERS.query]?.members ?? []).map((m) => m.name));
  const requested = onRequestMembers(corpus, supplier.contract, records, spec);
  const unreturned = unreturnedArrays(spec, records);
  const conditions = [];
  for (const entry of conditionPaths(records.members)) {
    const inArray = entry.name.includes(ARRAY);
    const head = entry.name.split(DOT)[0];
    const top = (head.endsWith(ARRAY) ? head.slice(0, -ARRAY.length) : head).toLowerCase();
    if (requested.has(top) || unreturned.some((array) => entry.name === array || entry.name.startsWith(`${array}${DOT}`))) continue;
    const m = entry.member;
    if (m.type === "object" || m.type === "array") continue;
    const leaf = leafOf(entry.name);
    const member = `${records.prefix}${entry.name}`;
    let condition;
    const special = conditionRuling(rulings, supplier, records, entry);
    if (special?.exclude) { special.used += 1; continue; }
    if (special?.values !== undefined) {
      special.used += 1;
      condition = { member, compare: publishedLabel("compare", "fixed_values"), values: [...special.values], ...(special.names === undefined ? {} : { meanings: Object.fromEntries(Object.entries(special.names).map(([value, names]) => [value, [...names]])) }), basis: rulingBasis(special.id), reason: special.reason };
    } else if (special?.compare === "value") {
      special.used += 1;
      condition = { member, compare: publishedLabel("compare", "value"), basis: rulingBasis(special.id), reason: special.reason };
      if (special.lookup?.source) condition.lookup = { source: rulingSource(special, special.lookup.source, context, { member, leaf, name: entry.name, section: null }) };
    } else if (m.format === SWAGGER.uuidFormat || IDENTITY_NAME.test(leaf)) {
      if (entry.name === CONFIG.identity.canonical_member) continue;
      condition = { member, compare: publishedLabel("compare", "identity"), resource: conditionResource(context, records, entry) };
      if (condition.resource.operation) {
        completeResourceContext(condition.resource, context);
        bindSiblingScope(condition.resource, records, entry);
      }
    } else if (m.enum_ref !== undefined) {
      const names = valueNames(corpus, rulings, m.enum_ref);
      condition = { member, compare: publishedLabel("compare", "fixed_values"), enum_ref: m.enum_ref, ...(names ? { meanings: names } : {}) };
    }
    else if (m.type === "boolean") condition = { member, compare: publishedLabel("compare", "fixed_values"), values: [false, true] };
    else if (m.type === "string" && ORDERED.date_formats.includes(m.format)) condition = { member, compare: publishedLabel("compare", "date") };
    else if (ORDERED.number_types.includes(m.type)) condition = { member, compare: publishedLabel("compare", "number") };
    else {
      const text = statedText(rulings, entry);
      if (text === undefined) continue;
      condition = { member, ...text };
    }
    const ordered = ORDERED.compare.some((role) => publishedLabel("compare", role) === condition.compare);
    const ruled = inArray || ordered || condition.compare === publishedLabel("compare", TEXT_COMPARE) ? undefined : (rulings.list_conditions ?? []).find(
      (row) => row.member === entry.name && row.query_inputs.every((q) => query.has(q)) && takesEveryValue(corpus, members, row.filter, condition),
    );
    if (ruled) {
      ruled.used += 1;
      condition.filter = { input: ruled.filter, ...(ruled.with ? { with: copy(ruled.with) } : {}) };
      condition.basis = rulingBasis(ruled.id);
      condition.reason = ruled.reason;
    } else if (condition.compare !== publishedLabel("compare", "value") && !ordered && !inArray) {
      const camel = entry.name.split(DOT).map((part, index) => (index === 0 ? part : part[0].toUpperCase() + part.slice(1))).join("");
      const input = `${PARAMETERS.query}:${camel}`;
      if (query.has(camel) && takesEveryValue(corpus, members, input, condition)) condition.filter = { input };
    }
    condition.applied = publishedLabel("applied", condition.filter ? "filter" : "after-reading");
    conditions.push(condition);
  }
  const reach = [];
  for (const row of rulings.list_reach ?? []) {
    if (!row.query_inputs.every((q) => query.has(q)) || context.inputs.some((input) => input.member === row.input && input.required)) continue;
    row.used += 1;
    const own = describeInput(spec, { section: PARAMETERS.query, name: row.input.split(":")[1] });
    reach.push({
      input: row.input, default: copy(row.default), default_basis: publishedLabel("default_basis"), whole_list: row.whole_list,
      evidence: (own ?? row.evidence).replace(/\s+/g, " ").trim(), basis: rulingBasis(row.id),
    });
  }
  const out = { records: records.records, scope: scopeOf(supplier.contract), paging: pagingOf(supplier.contract, records), show: [], conditions };
  if (reach.length) out.reach = reach;
  return out;
}
