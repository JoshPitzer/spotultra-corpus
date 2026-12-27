import { collectionKey, isParameter, parameterName, recordsOf, segmentsOf, successVariants } from "./contract.mjs";
import { CONFIG, DOT, HEADER, HEADER_BINDING, LIFECYCLE, PATH_BINDING, PLANE_DIRECTORY, PREVIEW_MARK, RESPONSE } from "./settings.mjs";

export function buildIndexes(corpus) {
  const lists = new Map();
  for (const op of corpus.live.values()) {
    const c = op.contract;
    if (c.method !== CONFIG.operations.list_method) continue;
    const records = recordsOf(c);
    if (!records) continue;
    const key = collectionKey(c.host, segmentsOf(c.path));
    if (!lists.has(key)) lists.set(key, []);
    lists.get(key).push({ key: op.key, records });
  }
  const owners = new Map();
  for (const op of corpus.live.values()) {
    const segments = segmentsOf(op.contract.path);
    segments.forEach((segment, index) => {
      if (!isParameter(segment) || index === 0 || isParameter(segments[index - 1])) return;
      const key = collectionKey(op.contract.host, segments.slice(0, index));
      const name = parameterName(segment);
      if (!owners.has(name)) owners.set(name, new Map());
      owners.get(name).set(key, { key, host: op.contract.host, segments: segments.slice(0, index) });
    });
  }
  const handovers = new Map();
  const add = (key, entry) => {
    if (!handovers.has(key)) handovers.set(key, []);
    if (!handovers.get(key).some((e) => e.operation === entry.operation && e.returns === entry.returns)) handovers.get(key).push(entry);
  };
  for (const op of corpus.live.values()) {
    for (const variant of op.contract.response?.variants ?? []) {
      const lifecycle = variant.lifecycle ?? {};
      if (lifecycle.kind !== LIFECYCLE.kind) continue;
      for (const read of lifecycle.read ? [lifecycle.read] : lifecycle.reads ?? []) {
        const target = corpus.operations.get(`${PLANE_DIRECTORY[read.plane]}/${read.spotultra_id}`);
        if (!target) continue;
        const located = (binding) => read.target !== undefined && binding.from.startsWith(HEADER_BINDING);
        const bound = new Set(read.bindings.filter((b) => b.to.startsWith(PATH_BINDING) && !located(b)).map((b) => b.to.slice(PATH_BINDING.length)));
        const segments = segmentsOf(target.contract.path);
        segments.forEach((segment, index) => {
          if (!isParameter(segment) || index === 0 || isParameter(segments[index - 1]) || bound.has(parameterName(segment))) return;
          add(`${collectionKey(target.contract.host, segments.slice(0, index))}#${parameterName(segment)}`, {
            operation: op.key, returns: `${HEADER}${read.target.header}`,
          });
        });
      }
    }
    if (op.contract.method === CONFIG.operations.producer_method) {
      for (const variant of successVariants(op.contract)) {
        for (const member of variant.members ?? []) {
          if (member.name.includes(DOT) || member.type === "array" || member.type === "object") continue;
          add(`${collectionKey(op.contract.host, segmentsOf(op.contract.path))}@${member.name}`, {
            operation: op.key, returns: `${RESPONSE}${member.name}`,
          });
        }
      }
    }
  }
  const groups = new Map();
  for (const op of corpus.live.values()) {
    const key = `${op.contract.host}|${op.contract.method}|${collectionKey("", segmentsOf(op.contract.path))}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(op);
  }
  const variantFlag = new Map();
  for (const ops of groups.values()) {
    const marked = ops.filter((op) => PREVIEW_MARK.test(op.contract.operation));
    if (!marked.length || marked.length === ops.length) continue;
    for (const op of ops) variantFlag.set(op.key, marked.includes(op));
  }
  return { lists, owners, handovers, variantFlag };
}

export function listOf(indexes, corpus, collection) {
  const candidates = indexes.lists.get(collection) ?? [];
  if (candidates.length <= 1) return candidates[0];
  const released = candidates.filter(
    (candidate) => !PREVIEW_MARK.test(corpus.operations.get(candidate.key).contract.operation),
  );
  return released.length === 1 ? released[0] : undefined;
}
