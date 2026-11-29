import { latestTimestamp } from "../time.mjs";

export function setIndexEntry(index, plane, id, entry, planeOrder) {
  const planes = { ...index.ids };
  const entries = { ...(planes[plane] ?? {}), [id]: entry };
  planes[plane] = Object.fromEntries(Object.entries(entries).sort((left, right) => Number(left[0]) - Number(right[0])));
  const ids = Object.fromEntries(planeOrder.filter((name) => planes[name]).map((name) => [name, planes[name]]));
  const count = Object.values(ids).reduce((total, operations) => total + Object.keys(operations).length, 0);
  const updated = Object.values(ids).flatMap((operations) => Object.values(operations).map((operation) => operation.last_updated));
  return { ...index, generated_at: latestTimestamp([index.generated_at, ...updated]), count, ids };
}

export function nextId(index, plane, reserved) {
  const used = [...Object.keys(index.ids[plane] ?? {}), ...(reserved[plane] ?? [])].map(Number);
  return String(Math.max(0, ...used) + 1);
}
