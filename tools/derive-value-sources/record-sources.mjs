export function personSources(record) {
  return [record.lookup?.source, ...(record.lookup?.any_of ?? []), record.default?.record?.source].filter(Boolean);
}
