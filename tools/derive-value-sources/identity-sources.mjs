import { publishedLabel, rulingBasis } from "./published-labels.mjs";
import { collectionKey, isAdminPath, isParameter, leafOf, leafPaths, parameterName, recordMember, segmentsOf, successVariants } from "./contract.mjs";
import { copy, fail } from "./files.mjs";
import { listOf } from "./indexes.mjs";
import { onRequestMembers } from "./source-specs.mjs";
import { ARRAY, CONFIG, DOT, IDENTITY_NAME, MATCH_ON, PARAMETERS, RESPONSE, SWAGGER, TEXT_COMPARE } from "./settings.mjs";

const identityFields = CONFIG.identity;
const namedParameter = new RegExp(identityFields.named_parameter_pattern);

export function identityMemberFor(records, parameter) {
  const has = (name) => recordMember(records, name) !== undefined;
  if (namedParameter.test(parameter)) {
    const name = identityFields.named_identity_order.find(has);
    if (name !== undefined) return name;
  }
  if (has(identityFields.canonical_member)) return identityFields.canonical_member;
  if (has(parameter)) return parameter;
  return undefined;
}

export function nameMemberFor(records) {
  for (const candidate of identityFields.display_order) {
    if (recordMember(records, candidate)?.type === "string") return candidate;
  }
  return null;
}

function selectBy(contract, records) {
  const query = new Set((contract[PARAMETERS.query]?.members ?? []).map((m) => m.name));
  const out = [];
  for (const name of identityFields.narrowing_fields) {
    const member = recordMember(records, name);
    if (member?.enum_ref !== undefined && query.has(name)) {
      out.push({ member: `${records.prefix}${name}`, enum_ref: member.enum_ref, filter: `${PARAMETERS.query}:${name}` });
    }
  }
  return out;
}

function plainText(member, leaf) {
  if (member.type !== "string" || member.format !== undefined || member.enum_ref !== undefined) return false;
  return member.sensitivity === undefined && member.name_semantics !== "literal" && !IDENTITY_NAME.test(leaf);
}

function textRuling(rulings, leaf) {
  const row = (rulings.stated_text ?? []).find((candidate) => candidate.regex.test(leaf));
  if (row) row.used += 1;
  return row;
}

export function conditionRuling(rulings, op, records, entry) {
  return (rulings.condition_resources ?? []).find(
    (row) =>
      row.member === entry.name &&
      (row.operations === undefined || row.operations.includes(op.key)) &&
      (row.records === undefined || row.records === records.records),
  );
}

export function statedText(rulings, entry) {
  if (!plainText(entry.member, leafOf(entry.name))) return undefined;
  const row = textRuling(rulings, leafOf(entry.name));
  if (!row) return { compare: publishedLabel("compare", TEXT_COMPARE) };
  return row.compare === undefined ? undefined : { compare: publishedLabel("compare", row.compare), basis: rulingBasis(row.id), reason: row.reason };
}

// A nested object with an identity and a name of its own is a related object, unless it holds the record's own name.
function namesRelatedObject(paths, entry, name) {
  const parts = entry.name.split(DOT);
  return parts.slice(0, -1).some((_, index) => {
    const prefix = `${parts.slice(0, index + 1).join(DOT)}${DOT}`;
    if (name.startsWith(prefix)) return false;
    const members = paths
      .filter((other) => other.name.startsWith(prefix) && !other.name.slice(prefix.length).includes(DOT))
      .map((other) => ({ ...other.member, name: other.name.slice(prefix.length) }));
    return members.some((m) => m.format === SWAGGER.uuidFormat || IDENTITY_NAME.test(m.name)) && nameMemberFor({ members }) !== null;
  });
}

export function matchOn(derivation, supplier, records, name) {
  const { rulings } = derivation;
  const out = name === null ? [] : [`${records.prefix}${name}`];
  const paths = leafPaths(records.members);
  const requested = onRequestMembers(derivation.corpus, supplier.contract, records, derivation.specs.get(supplier.key));
  for (const entry of paths) {
    if (entry.name.includes(ARRAY) || requested.has(entry.name.split(DOT)[0].toLowerCase())) continue;
    const kept = MATCH_ON.members.some((row) => row.member === entry.name && row.type === entry.member.type);
    if (!kept) {
      const ruled = conditionRuling(rulings, supplier, records, entry);
      if (ruled?.exclude) continue;
      if (ruled?.compare !== TEXT_COMPARE && statedText(rulings, entry)?.compare !== publishedLabel("compare", TEXT_COMPARE)) continue;
      if (name !== null && namesRelatedObject(paths, entry, name)) continue;
    }
    const full = `${records.prefix}${entry.name}`;
    if (!out.includes(full)) out.push(full);
  }
  return out;
}

const { next_token_members: nextTokens, offset } = CONFIG.pagination;

export function offsetPaging(contract) {
  const query = new Map((contract[PARAMETERS.query]?.members ?? []).map((member) => [member.name, member]));
  if (!query.has(offset.top) || !query.has(offset.skip)) return undefined;
  const paging = { by: publishedLabel("paging", "offset"), top: `${PARAMETERS.query}:${offset.top}`, skip: `${PARAMETERS.query}:${offset.skip}` };
  const maximum = query.get(offset.top).maximum;
  if (maximum !== undefined) paging.page_size = maximum;
  return paging;
}

export function pagingOf(contract, records) {
  for (const variant of successVariants(contract)) {
    const p = variant.pagination;
    if (p && `${RESPONSE}${p.collection_path}${ARRAY}` === records.records) {
      const out = { by: publishedLabel("paging", "continuation") };
      if (p.continuation_uri_path) out.uri = `${RESPONSE}${p.continuation_uri_path}`;
      if (p.continuation_token_path) out.token = `${RESPONSE}${p.continuation_token_path}`;
      if (p.token_query_parameter) out.token_query_parameter = p.token_query_parameter;
      if (p.token_body_member) out.token_body_member = p.token_body_member;
      return out;
    }
  }
  const paging = offsetPaging(contract);
  if (paging) return paging;
  const query = new Set((contract[PARAMETERS.query]?.members ?? []).map((member) => member.name));
  for (const variant of successVariants(contract)) {
    const headers = new Set((variant.headers?.members ?? []).map((header) => header.name.toLowerCase()));
    const pair = (CONFIG.pagination.header_continuation ?? []).find((row) => headers.has(row.header) && query.has(row.query));
    if (pair) return { by: publishedLabel("paging", "continuation"), token: `header:${pair.header}`, token_query_parameter: pair.query };
  }
  for (const variant of successVariants(contract)) {
    const next = (variant.members ?? []).find((m) => nextTokens.includes(m.name));
    if (next) return { by: publishedLabel("paging", "first-page-only"), next: `${RESPONSE}${next.name}` };
  }
  return { by: publishedLabel("paging", "none") };
}

export const scopeOf = (contract) => (isAdminPath(contract.path) || CONFIG.tenant_scope_hosts.includes(contract.host) ? publishedLabel("scope", "tenant") : publishedLabel("scope", "caller"));

// name and match_on are the list's own, set for every consumer once the list's naming is derived (list-naming.mjs).
export function identitySource(derivation, supplier, records, identity, context) {
  const source = {
    operation: supplier.key,
    collection: supplier.contract.path,
    scope: scopeOf(supplier.contract),
    records: records.records,
    identity: `${records.prefix}${identity}`,
    name: null,
    match_on: [],
    paging: pagingOf(supplier.contract, records),
  };
  const narrowing = selectBy(supplier.contract, records);
  if (narrowing.length) source.select_by = narrowing;
  if (context.length) source.context = context;
  const filter = matchFilterRuling(derivation.rulings, supplier);
  if (filter) {
    filter.used += 1;
    source.match_filter = { input: filter.input, between: filter.between, after: filter.after, escape: copy(filter.escape), join: filter.join, basis: rulingBasis(filter.id) };
  }
  return source;
}

function matchFilterRuling(rulings, supplier) {
  const collection = collectionKey(supplier.contract.host, segmentsOf(supplier.contract.path));
  return (rulings.match_filters ?? []).find((row) => row.collections.includes(collection));
}

function siblingOf(member, sibling) {
  const at = member.lastIndexOf(DOT);
  return `${member.slice(0, at < 0 ? member.indexOf(":") + 1 : at + DOT.length)}${sibling}`;
}

export function lookupOf(row, context, input, records) {
  const { corpus, indexes } = context;
  const by = siblingOf(input.member, row.lookup.sibling);
  const present = records ? recordMember(records, by.slice(records.prefix.length)) !== undefined : context.inputs.some((other) => other.member === by);
  if (!present) return undefined;
  const sources = {};
  for (const [value, collection] of Object.entries(row.lookup.lists)) {
    const list = listOf(indexes, corpus, collection);
    if (!list) fail("ruling_collection_without_list", row.id);
    const identity = identityMemberFor(list.records, input.leaf);
    if (!identity) fail("ruling_identity_member_unknown", row.id);
    sources[value] = identitySource(context, corpus.operations.get(list.key), list.records, identity, []);
  }
  return { by, sources };
}

export const supplierPathParameters = (supplier) =>
  segmentsOf(supplier.contract.path).filter(isParameter).map(parameterName);

export function prefixContext(consumerSegments, supplier, length) {
  const consumerParameters = consumerSegments.slice(0, length).filter(isParameter).map(parameterName);
  return supplierPathParameters(supplier).map((name, index) => ({
    input: `${PARAMETERS.path}:${name}`,
    from: `${PARAMETERS.path}:${consumerParameters[index]}`,
  }));
}

export function nameContext(consumerInputs, supplier, input) {
  const available = new Set(consumerInputs.map((i) => i.member));
  const parent = input && input.section === "body" ? input.name.slice(0, input.name.includes(DOT) ? input.name.lastIndexOf(DOT) + DOT.length : 0) : undefined;
  const context = [];
  for (const name of supplierPathParameters(supplier)) {
    const candidates = [
      ...(parent !== undefined ? [`body:${parent}${name}`] : []),
      `${PARAMETERS.path}:${name}`,
      `${PARAMETERS.query}:${name}`,
    ];
    const from = candidates.find((candidate) => available.has(candidate));
    if (from) context.push({ input: `${PARAMETERS.path}:${name}`, from });
  }
  return context;
}
