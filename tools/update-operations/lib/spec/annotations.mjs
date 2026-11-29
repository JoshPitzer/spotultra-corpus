function segmentOf(entry, index, keys) {
  const key = entry && typeof entry === "object" ? keys.find((candidate) => ["string", "number"].includes(typeof entry[candidate])) : undefined;
  return key ? { key, value: entry[key] } : index;
}

function walk(node, pointer, rules, found) {
  if (Array.isArray(node)) {
    node.forEach((entry, index) => walk(entry, [...pointer, segmentOf(entry, index, rules.keys)], rules, found));
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith(rules.prefix)) found.push({ pointer, key, value });
    else walk(value, [...pointer, key], rules, found);
  }
}

export function annotationsOf(node, rules) {
  const found = [];
  walk(node, [], rules, found);
  return found;
}

function step(current, segment) {
  if (!current || typeof current !== "object") return undefined;
  if (segment !== null && typeof segment === "object") return Array.isArray(current) ? current.find((entry) => entry?.[segment.key] === segment.value) : undefined;
  return current[segment];
}

export function pointerText(pointer) {
  return pointer.map((segment) => (segment !== null && typeof segment === "object" ? `[${segment.key}=${segment.value}]` : segment)).join("/");
}

export function reapply(node, annotations) {
  const lost = [];
  for (const annotation of annotations) {
    const target = annotation.pointer.reduce(step, node);
    if (target && typeof target === "object" && !Array.isArray(target)) target[annotation.key] = annotation.value;
    else lost.push(annotation);
  }
  return lost;
}
