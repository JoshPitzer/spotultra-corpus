import { recordKind, rulingBasis } from "./published-labels.mjs";
import { recordMember, recordsFromPath } from "./contract.mjs";
import { matchOn, nameMemberFor } from "./identity-sources.mjs";
import { showOf } from "./lists.mjs";
import { allRulings } from "./rulings.mjs";
import { CONFIG } from "./settings.mjs";

const listKey = (operation, records) => `${operation} ${records}`;

// Every identity source that takes a record of a list: input sources, their directory lookups,
// and the resources of list conditions with their lookups.
export function consumingSources(documents) {
  const out = [];
  const add = (source, basis) => out.push({ source, basis });
  for (const document of documents.values()) {
    for (const record of document.members) {
      if (record.kind === recordKind("record_identity")) add(record.source, record.basis);
      for (const source of Object.values(record.lookup?.sources ?? {})) add(source);
      if (record.lookup?.source) add(record.lookup.source);
      for (const source of record.lookup?.any_of ?? []) add(source);
    }
    for (const list of document.lists ?? []) {
      for (const condition of list.conditions) {
        if (condition.resource?.operation) add(condition.resource, condition.resource.basis);
        for (const source of Object.values(condition.resource?.lookup?.sources ?? {})) add(source);
        if (condition.lookup?.source) add(condition.lookup.source);
      }
    }
  }
  return out;
}

function rulingsByList(corpus, rulings, failures) {
  const byList = new Map();
  for (const row of rulings.list_names ?? []) {
    const supplier = corpus.live.get(row.operation);
    if (!supplier) { row.used += 1; failures.push({ op: null, member: null, code: "list_name_ruling_operation_unknown", detail: { ruling: row.id, operation: row.operation } }); continue; }
    const records = recordsFromPath(supplier.contract, row.records);
    if (!records) { row.used += 1; failures.push({ op: row.operation, member: null, code: "list_name_ruling_records_unknown", detail: { ruling: row.id, records: row.records } }); continue; }
    const missing = [...(row.key ?? []), ...(row.name === null ? [] : [row.name])].filter((member) => !recordMember(records, member));
    if (missing.length) { row.used += 1; failures.push({ op: row.operation, member: records.records, code: "list_name_ruling_member_missing", detail: { ruling: row.id, members: missing } }); continue; }
    const key = listKey(row.operation, records.records);
    if (byList.has(key)) { row.used += 1; failures.push({ op: row.operation, member: records.records, code: "list_name_ruling_duplicate", detail: [byList.get(key).id, row.id] }); }
    else byList.set(key, row);
  }
  return byList;
}

// Derives once, for every list a document describes, how its records are identified and named,
// and gives every consuming identity source the list's name and match_on. Returns the failures.
export function nameLists(corpus, rulings, documents, specs) {
  const failures = [];
  const ruled = rulingsByList(corpus, rulings, failures);
  const rulingByBasis = new Map(allRulings(rulings).map((row) => [rulingBasis(row.id), row]));
  const consumers = new Map();
  for (const consumer of consumingSources(documents)) {
    const key = listKey(consumer.source.operation, consumer.source.records);
    if (!consumers.has(key)) consumers.set(key, []);
    consumers.get(key).push(consumer);
  }
  const naming = new Map();
  for (const [operation, document] of documents) {
    if (!document.lists) continue;
    const supplier = corpus.operations.get(operation);
    document.lists = document.lists.map((list) => {
      const records = recordsFromPath(supplier.contract, list.records);
      const key = listKey(operation, list.records);
      const own = consumers.get(key) ?? [];
      const row = ruled.get(key);
      if (row) row.used += 1;
      const full = (member) => `${records.prefix}${member}`;

      // The key: a ruling's (an array, or null when undecided); else the record's own system-assigned top-level id. Nothing else is a key without a ruling.
      let recordKey;
      if (row && row.key !== undefined) recordKey = row.key === null ? null : row.key.map(full);
      else if (recordMember(records, CONFIG.identity.canonical_member)) recordKey = [full(CONFIG.identity.canonical_member)];
      else {
        failures.push({ op: operation, member: list.records, code: "list_key_unsettled", detail: { identities: [...new Set(own.map((c) => c.source.identity))].sort() } });
        recordKey = null;
      }

      // A per-input ruling's source.name, null included, is a stated name; they must agree, and agree with a list ruling.
      const stated = [...new Set(own.map((c) => rulingByBasis.get(c.basis)).filter((r) => r?.source?.name !== undefined).map((r) => r.source.name))]
        .sort((a, b) => String(a).localeCompare(String(b)));
      const shown = (value) => (value === null ? null : full(value));
      let name;
      if (row) {
        name = row.name;
        const contradicting = stated.filter((value) => value !== row.name);
        if (contradicting.length) failures.push({ op: operation, member: list.records, code: "list_name_ruling_contradicted", detail: { ruling: row.id, name: shown(row.name), stated: contradicting.map(shown) } });
      } else {
        if (stated.length > 1) failures.push({ op: operation, member: list.records, code: "list_name_unsettled", detail: { names: stated.map(shown) } });
        name = stated.length ? stated[0] : nameMemberFor(records);
      }

      const named = { key: recordKey, name: name === null ? null : full(name), match_on: matchOn({ corpus, rulings, specs }, supplier, records, name) };
      naming.set(key, named);
      const { reach, ...head } = list;
      return { ...head, show: showOf(records, list.conditions, name, nameMemberFor(records)), ...(reach === undefined ? {} : { reach }), ...named };
    });
  }
  for (const [key, own] of consumers) {
    const named = naming.get(key);
    if (!named) continue;
    for (const { source } of own) {
      source.name = named.name;
      source.match_on = [...named.match_on];
    }
  }
  return failures;
}
