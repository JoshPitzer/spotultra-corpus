import { recordKind } from "./published-labels.mjs";

export function personSources(record) {
  return [record.lookup?.source, ...(record.lookup?.any_of ?? []), record.default?.record?.source].filter(Boolean);
}

export function recordListSources(record) {
  return [
    ...(record.kind === recordKind("record_identity") ? [record.source] : []),
    ...Object.values(record.lookup?.sources ?? {}),
    ...personSources(record),
  ];
}

export function conditionListSources(condition) {
  return [
    ...(condition.resource?.operation ? [condition.resource] : []),
    ...Object.values(condition.resource?.lookup?.sources ?? {}),
    ...(condition.lookup?.source ? [condition.lookup.source] : []),
  ];
}

export function hasListEntry(documents, operation, records) {
  return (documents.get(operation)?.lists ?? []).some((list) => list.records === records);
}

export function identityRecords(members) {
  return members.flatMap((record) => {
    if (record.kind === recordKind("record_identity")) return [record];
    const source = record.kind === recordKind("record_person") ? record.lookup?.source : undefined;
    return source === undefined || source.composed !== undefined || source.identity_part !== undefined ? [] : [{ ...record, source }];
  });
}
