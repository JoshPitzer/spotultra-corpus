import { recordKind } from "./published-labels.mjs";

export function personSources(record) {
  return [record.lookup?.source, ...(record.lookup?.any_of ?? []), record.default?.record?.source].filter(Boolean);
}

export function identityRecords(members) {
  return members.flatMap((record) => {
    if (record.kind === recordKind("record_identity")) return [record];
    const source = record.kind === recordKind("record_person") ? record.lookup?.source : undefined;
    return source === undefined || source.composed !== undefined || source.identity_part !== undefined ? [] : [{ ...record, source }];
  });
}
