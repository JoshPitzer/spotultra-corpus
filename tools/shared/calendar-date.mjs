export function isCalendarDate(value, pattern) {
  if (typeof value !== "string" || !new RegExp(pattern).test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}
