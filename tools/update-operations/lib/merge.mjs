function keyOf(entry, keys) {
  if (!entry || typeof entry !== "object") return null;
  const key = keys.find((candidate) => entry[candidate] !== undefined);
  return key ? `${key}:${JSON.stringify(entry[key])}` : null;
}

export function normalizeContract(node) {
  if (Array.isArray(node)) return node.map(normalizeContract);
  if (!node || typeof node !== "object") return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === "enum_ref" || key === "enum") out.enum = true;
    else out[key] = normalizeContract(value);
  }
  return out;
}

function isKeyed(list, keys) {
  return list.length > 0 && list.every((entry) => keyOf(entry, keys) !== null);
}

function mergeKeyed(existing, before, after, path, rules) {
  const index = (list) => new Map(list.map((entry) => [keyOf(entry, rules.keys), entry]));
  const current = index(existing);
  const old = index(before);
  const next = index(after);
  const result = [];
  const placed = new Set();
  const emitExistingOnly = (upTo) => {
    for (const entry of existing) {
      const key = keyOf(entry, rules.keys);
      if (key === upTo) break;
      if (!placed.has(key) && !old.has(key) && !next.has(key)) {
        result.push(entry);
        placed.add(key);
      }
    }
  };
  for (const entry of after) {
    const key = keyOf(entry, rules.keys);
    emitExistingOnly(key);
    placed.add(key);
    const merged = mergeNode(current.get(key), old.get(key), entry, `${path}[${key}]`, rules);
    if (merged !== undefined) result.push(merged);
  }
  emitExistingOnly(null);
  for (const [key, entry] of current) {
    if (placed.has(key) || next.has(key)) continue;
    if (!old.has(key)) result.push(entry);
    else if (!rules.same(entry, old.get(key)) && rules.resolve(`${path}[${key}]`, "removed", undefined, entry) !== undefined) result.push(entry);
  }
  return result;
}

function mergeSet(existing, before, after) {
  const removed = before.filter((value) => !after.includes(value));
  const added = after.filter((value) => !before.includes(value) && !existing.includes(value));
  return [...existing.filter((value) => !removed.includes(value)), ...added];
}

function mergeNode(existing, before, after, path, rules) {
  const { same } = rules;
  if (same(before, after)) return existing;
  if (existing === undefined) {
    if (before === undefined) return after;
    return rules.resolve(path, "absent", after, existing);
  }
  if (after === undefined) {
    if (same(existing, before)) return undefined;
    return rules.resolve(path, "removed", undefined, existing);
  }
  if (Array.isArray(existing) && Array.isArray(after)) {
    const old = Array.isArray(before) ? before : [];
    if (isKeyed(existing, rules.keys) || isKeyed(after, rules.keys)) return mergeKeyed(existing, old, after, path, rules);
    if ([...existing, ...old, ...after].every((value) => typeof value !== "object")) return mergeSet(existing, old, after);
  }
  if (existing && after && typeof existing === "object" && typeof after === "object" && !Array.isArray(existing) && !Array.isArray(after)) {
    const old = before && typeof before === "object" ? before : {};
    const result = {};
    for (const key of [...Object.keys(existing), ...Object.keys(after).filter((name) => !(name in existing))]) {
      if (rules.enums && (key === "enum_ref" || key === "enum")) continue;
      const merged = mergeNode(existing[key], old[key], after[key], `${path}.${key}`, rules);
      if (merged !== undefined) result[key] = merged;
    }
    return rules.enums ? { ...result, ...enumOutcome(existing, old, after) } : result;
  }
  if (same(existing, before)) return after;
  if (same(existing, after)) return existing;
  return rules.resolve(path, "edited", after, existing);
}

function enumOutcome(existing, before, after) {
  if (existing.enum_ref !== undefined) return before.enum !== undefined && after.enum === undefined ? {} : { enum_ref: existing.enum_ref };
  if (after.enum !== undefined && before.enum === undefined) return { enum: after.enum };
  return {};
}

function resolver(outcome, choose, reasons) {
  return (path, kind, after, existing) => {
    const reason = reasons[kind];
    const choice = choose(path, kind);
    if (choice === "conflict") {
      outcome.conflicts.push({ path, reason });
      return existing;
    }
    outcome.notes.push({ path, reason, kept: choice });
    return choice === "upstream" ? after : existing;
  };
}

export function mergeContracts(existing, before, after, outcome, rules) {
  const same = (left, right) => JSON.stringify(normalizeContract(left)) === JSON.stringify(normalizeContract(right));
  const choose = (path, kind) => rules.mergePolicy[kind];
  return mergeNode(existing, before, after, "", { same, keys: rules.elementKeys, enums: true, resolve: resolver(outcome, choose, rules.mergeReasons) });
}

export function mergeDocuments(existing, before, after, path, outcome, rules) {
  const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
  const choose = (at, kind) => (rules.upstreamTextKeys.includes(at.split(".").pop()) ? "upstream" : rules.mergePolicy[kind]);
  return mergeNode(existing, before, after, path, { same, keys: rules.elementKeys, enums: false, resolve: resolver(outcome, choose, rules.mergeReasons) });
}
