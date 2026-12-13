// The identity sources a person record reads besides its own value: its lookup's source or
// any_of sources, and the record its default is built from.
export function personSources(record) {
  return [record.lookup?.source, ...(record.lookup?.any_of ?? []), record.default?.record?.source].filter(Boolean);
}
