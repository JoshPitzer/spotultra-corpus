import { publishedLabel, recordKind } from "./published-labels.mjs";
import { collectionsOf, inputsOf, isParameter, recordsFromPath, recordsOf, segmentsOf, successVariants } from "./contract.mjs";
import { supplierPathParameters } from "./identity-sources.mjs";
import { listEntry } from "./lists.mjs";
import { personSources } from "./record-sources.mjs";
import { ARRAY, CHILD, CONFIG, DOT, PARAMETERS, RESPONSE } from "./settings.mjs";

function listsWhole(contract, records) {
  const declared = successVariants(contract).some((variant) => {
    const collection = variant.pagination?.collection_path ?? variant.result_collection?.collection_path;
    return collection !== undefined && `${RESPONSE}${collection}${ARRAY}` === records.records;
  });
  return declared || CHILD.records.includes(records.records);
}

function historyOf(rulings, operation, records) {
  return rulings.list_history.find((row) => row.operation === operation && row.records === records);
}

function childLists(corpus, indexes, documents) {
  const byParent = new Map();
  for (const op of corpus.live.values()) {
    if (op.contract.method !== CONFIG.operations.list_method || indexes.variantFlag.get(op.key) === true) continue;
    if (isParameter(segmentsOf(op.contract.path).at(-1) ?? "")) continue;
    const records = recordsOf(op.contract);
    if (!records || !listsWhole(op.contract, records)) continue;
    const members = documents.get(op.key).members;
    const own = members.find((m) => m.member === `${PARAMETERS.path}:${supplierPathParameters(op).at(-1)}`);
    if (own?.kind !== recordKind("record_identity") || own.many !== undefined) continue;
    const carried = own.source.context ?? [];
    if (carried.some((b) => b.from === undefined || b.fallback !== undefined || b.when_absent !== undefined)) continue;
    const context = [...carried.map((b) => ({ input: b.from, from: b.input })), { input: own.member, from_member: own.source.identity }];
    const bound = new Set(context.map((b) => b.input));
    if (members.some((m) => m.required && !bound.has(m.member) && m.source?.fixed_value === undefined)) continue;
    const parent = `${own.source.operation} ${own.source.records}`;
    if (!byParent.has(parent)) byParent.set(parent, []);
    byParent.get(parent).push({
      member: own.source.identity, compare: publishedLabel("compare", CHILD.compare),
      child: { operation: op.key, records: records.records, context },
      applied: publishedLabel("applied", CHILD.applied), basis: CHILD.basis,
    });
  }
  return byParent;
}

function kindKey(contract, records) {
  const marker = (records?.members ?? []).find((member) => member.name === CHILD.same_kind.member);
  const segments = segmentsOf(contract.path);
  if (marker?.enum_ref === undefined || !segments.length || isParameter(segments.at(-1))) return undefined;
  return `${contract.host} ${segments.slice(0, -1).join("/")} ${marker.enum_ref}`;
}

function sameKindChildren(corpus, children) {
  const byKind = new Map();
  for (const [parent, list] of children) {
    const [operation, recordsPath] = parent.split(" ");
    const supplier = corpus.operations.get(operation);
    const key = kindKey(supplier.contract, recordsFromPath(supplier.contract, recordsPath));
    const general = (supplier.contract[PARAMETERS.query]?.members ?? []).some((member) => member.name === CHILD.same_kind.member);
    if (key === undefined || !general) continue;
    byKind.set(key, byKind.has(key) ? { parent: undefined, list: [] } : { parent, list });
  }
  return (operation, recordsPath, own) => {
    const supplier = corpus.operations.get(operation);
    const found = byKind.get(kindKey(supplier.contract, recordsFromPath(supplier.contract, recordsPath)) ?? "");
    if (!found || found.parent === undefined || found.parent === `${operation} ${recordsPath}`) return [];
    const inputs = new Set(inputsOf(supplier.contract).map((input) => input.member));
    const identity = `${recordsPath}${DOT}${CHILD.same_kind.identity}`;
    return found.list
      .filter((condition) => !own.some((other) => other.child.operation === condition.child.operation) && condition.child.context.every((binding) => binding.from === undefined || inputs.has(binding.from)))
      .map((condition) => ({ ...condition, member: identity, child: { ...condition.child, context: condition.child.context.map((binding) => (binding.from_member === undefined ? { ...binding } : { ...binding, from_member: identity })) }, basis: CHILD.same_kind.basis }));
  };
}

export function attachLists(corpus, indexes, rulings, documents, sourceSpecs) {
  const children = childLists(corpus, indexes, documents);
  const ofSameKind = sameKindChildren(corpus, children);
  const pending = [];
  const seen = new Set();
  const want = (operation, recordsPath) => {
    const key = `${operation} ${recordsPath}`;
    if (seen.has(key)) return;
    seen.add(key);
    pending.push({ operation, recordsPath });
  };
  for (const document of documents.values()) {
    for (const record of document.members) {
      if (record.kind === recordKind("record_identity")) want(record.source.operation, record.source.records);
      for (const source of Object.values(record.lookup?.sources ?? {})) want(source.operation, source.records);
      for (const source of personSources(record)) want(source.operation, source.records);
    }
  }
  for (const op of corpus.live.values()) {
    for (const records of collectionsOf(op.contract)) want(op.key, records.records);
  }
  for (const row of rulings.list_names ?? []) {
    const supplier = corpus.live.get(row.operation);
    const records = supplier && recordsFromPath(supplier.contract, row.records);
    if (records) want(row.operation, records.records);
  }
  while (pending.length) {
    const { operation, recordsPath } = pending.shift();
    const document = documents.get(operation);
    if (!document) continue;
    const supplier = corpus.operations.get(operation);
    const records = recordsFromPath(supplier.contract, recordsPath);
    const entry = listEntry(corpus, indexes, rulings, supplier, records, sourceSpecs, document.members);
    const history = historyOf(rulings, operation, recordsPath);
    const ownChildren = children.get(`${operation} ${recordsPath}`) ?? [];
    entry.conditions.push(...ownChildren, ...ofSameKind(operation, recordsPath, ownChildren));
    for (const c of entry.conditions) {
      if (history?.timestamps.includes(c.member)) c.comparison = history.comparison;
      if (c.resource?.operation) want(c.resource.operation, c.resource.records);
      for (const source of Object.values(c.resource?.lookup?.sources ?? {})) want(source.operation, source.records);
      if (c.lookup?.source) want(c.lookup.source.operation, c.lookup.source.records);
      if (c.child) {
        const source = historyOf(rulings, c.child.operation, c.child.records);
        if (source) {
          source.used += 1;
          c.child.ordering = source.ordering;
          c.child.coverage = source.coverage;
        }
        want(c.child.operation, c.child.records);
      }
    }
    document.lists = [...(document.lists ?? []), entry].sort((a, b) => (a.records < b.records ? -1 : a.records > b.records ? 1 : 0));
  }
  for (const [key, document] of documents) {
    if (!document.lists) continue;
    const { members, ...head } = document;
    documents.set(key, { ...head, members });
  }
}
