export function codeUnitCompare(left, right) {
  if (left === right) return 0;
  return left < right ? -1 : 1;
}

export function orderKeys(object, keys) {
  const ordered = {};
  for (const key of keys) if (object[key] !== undefined) ordered[key] = object[key];
  for (const key of Object.keys(object)) if (!(key in ordered)) ordered[key] = object[key];
  return ordered;
}
