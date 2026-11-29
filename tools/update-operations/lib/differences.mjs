function keyOf(entry, keys) {
  const key = keys.find((candidate) => entry && typeof entry === "object" && entry[candidate] !== undefined);
  return key ? String(entry[key]) : JSON.stringify(entry);
}

export function differences(left, right, keys, path = "", found = []) {
  if (JSON.stringify(left) === JSON.stringify(right)) return found;
  if (Array.isArray(left) && Array.isArray(right)) {
    const rightKeys = new Map(right.map((entry) => [keyOf(entry, keys), entry]));
    const leftKeys = new Set(left.map((entry) => keyOf(entry, keys)));
    for (const entry of left) {
      const key = keyOf(entry, keys);
      if (rightKeys.has(key)) differences(entry, rightKeys.get(key), keys, `${path}[${key}]`, found);
      else found.push(`${path}[-${key}]`);
    }
    for (const key of rightKeys.keys()) if (!leftKeys.has(key)) found.push(`${path}[+${key}]`);
    return found;
  }
  if (left && right && typeof left === "object" && typeof right === "object") {
    for (const key of new Set([...Object.keys(left), ...Object.keys(right)])) differences(left[key], right[key], keys, `${path}.${key}`, found);
    return found;
  }
  found.push(path);
  return found;
}
