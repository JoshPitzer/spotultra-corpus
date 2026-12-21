import { recordKind, rulingBasis } from "./published-labels.mjs";
import { recordMember, recordsFromPath } from "./contract.mjs";
import { matchOn, nameMemberFor } from "./identity-sources.mjs";
import { keyCondition, showOf } from "./lists.mjs";
import { personSources } from "./record-sources.mjs";
import { allRulings } from "./rulings.mjs";
import { CONFIG } from "./settings.mjs";

const listKey = (operation, records) => `${operation} ${records}`;

export function consumingSources(documents) {
  const out = [];
  const add = (source, basis) => out.push({ source, basis });
  for (const document of documents.values()) {
    for (const record of document.members) {
      if (record.kind === recordKind("record_identity")) add(record.source, record.basis);
      for (const source of Object.values(record.lookup?.sources ?? {})) add(source);
      for (const source of personSources(record)) add(source);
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
    const missing = [...(row.key ?? []), ...(row.own_id ?? []), ...(row.name === null ? [] : [row.name])].filter((member) => !recordMember(records, member));
    if (missing.length) { row.used += 1; failures.push({ op: row.operation, member: records.records, code: "list_name_ruling_member_missing", detail: { ruling: row.id, members: missing } }); continue; }
    const key = listKey(row.operation, records.records);
    if (byList.has(key)) { row.used += 1; failures.push({ op: row.operation, member: records.records, code: "list_name_ruling_duplicate", detail: [byList.get(key).id, row.id] }); }
    else byList.set(key, row);
  }
  return byList;
}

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

      let recordKey;
      if (row && row.key !== undefined) recordKey = row.key === null ? null : row.key.map(full);
      else if (recordMember(records, CONFIG.identity.canonical_member)) recordKey = [full(CONFIG.identity.canonical_member)];
      else {
        failures.push({ op: operation, member: list.records, code: "list_key_unsettled", detail: { identities: [...new Set(own.map((c) => c.source.identity))].sort() } });
        recordKey = null;
      }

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
      const keyed = recordKey?.length === 1 && !list.conditions.some((condition) => condition.member === recordKey[0] && condition.child === undefined);
      const conditions = keyed ? [keyCondition(rulings, supplier, records, named), ...list.conditions] : list.conditions;
      const { key: provenKey, ...rest } = named;
      const ownId = row?.own_id?.map(full);
      for (const member of ownId ?? []) if (!conditions.some((condition) => condition.member === member && condition.child === undefined)) failures.push({ op: operation, member, code: "list_own_id_not_a_condition", detail: { ruling: row.id } });
      return { ...head, show: showOf(records, conditions, name, nameMemberFor(records)), conditions, ...(reach === undefined ? {} : { reach }), key: provenKey, ...(ownId === undefined ? {} : { own_id: ownId }), ...rest };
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
