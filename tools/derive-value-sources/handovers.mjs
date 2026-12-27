import { recordKind, rulingBasis } from "./published-labels.mjs";
import { collectionKey, inputsOf, isParameter, leafOf, parameterName, recordsFromPath, segmentsOf } from "./contract.mjs";
import { copy, fail } from "./files.mjs";
import { CONFIG, DOT, HEADER, LIFECYCLE, LOCATION_HEADER, PARAMETERS, PATH_BINDING, PLANE_DIRECTORY, RESPONSE } from "./settings.mjs";

export function sharedPath(first, second) {
  if (first.contract.host !== second.contract.host) return [];
  const a = segmentsOf(first.contract.path);
  const b = segmentsOf(second.contract.path);
  const pairs = [];
  for (let index = 0; index < Math.min(a.length, b.length); index += 1) {
    if (isParameter(a[index]) && isParameter(b[index])) {
      pairs.push([parameterName(a[index]), parameterName(b[index]), index]);
      continue;
    }
    if (isParameter(a[index]) || isParameter(b[index]) || a[index].toLowerCase() !== b[index].toLowerCase()) break;
  }
  return pairs;
}

function producerContext(producer, consumer) {
  return sharedPath(producer, consumer).map(([made, here]) => ({
    input: `${PARAMETERS.path}:${made}`,
    from: `${PARAMETERS.path}:${here}`,
  }));
}

export function completeHandles(corpus, op, members) {
  for (const record of members) {
    if (record.kind !== recordKind("record_runtime") || !record.source.produced_by) continue;
    const producer = corpus.operations.get(record.source.produced_by);
    if (!producer) fail("runtime_producer_missing", record.source.produced_by);
    const context = producerContext(producer, op);
    if (context.length) record.source.context = context;
  }
}

export const unboundReason = (nested) => nested ? CONFIG.unbound_reasons.nested : CONFIG.unbound_reasons.outside;

export function readsOf(contract) {
  return (contract.response?.variants ?? []).flatMap((variant) => {
    const lifecycle = variant.lifecycle ?? {};
    if (lifecycle.kind !== LIFECYCLE.kind) return [];
    return lifecycle.read ? [lifecycle.read] : lifecycle.reads ?? [];
  });
}

export function handoverCandidates(producer, consumer, member) {
  const [section, name] = member.split(/:(.*)/s);
  if (section === PARAMETERS.path) {
    const segments = segmentsOf(consumer.contract.path);
    const at = segments.indexOf(`{${name}}`);
    return { nested: true, at, inputs: segments.slice(0, at).filter(isParameter).map((seg) => `${PARAMETERS.path}:${parameterName(seg)}`) };
  }
  return { nested: false, at: -1, inputs: sharedPath(producer, consumer).map(([, here]) => `${PARAMETERS.path}:${here}`) };
}

function ruledRecord(rulings, { operation, returns }) {
  return (rulings.handovers ?? []).flatMap((row) => row.handed_over_by).find((entry) => entry.operation === operation && entry.returns === returns && entry.record !== undefined)?.record;
}

function finishedStates(corpus, { operation, returns }) {
  const producer = corpus.operations.get(operation);
  if (!producer || returns !== `${HEADER}${LOCATION_HEADER}`) return {};
  const states = {};
  for (const { completion } of readsOf(producer.contract)) {
    if (!completion?.path.startsWith(RESPONSE)) continue;
    const name = completion.path.slice(RESPONSE.length);
    states[name] = [...(states[name] ?? []), ...completion.succeeded_values];
  }
  return states;
}

function handedRecord(corpus, rulings, entry) {
  const ruled = Object.entries(ruledRecord(rulings, entry) ?? {}).map(([name, value]) => [name, [value]]);
  return { ...finishedStates(corpus, entry), ...Object.fromEntries(ruled) };
}

export function refusedByRecordRules(corpus, rulings, record, entry) {
  const handed = handedRecord(corpus, rulings, entry);
  const possible = (rule) => {
    const name = rule.member.slice(`${record.source.records}${DOT}`.length);
    return Object.hasOwn(handed, name) ? handed[name] : undefined;
  };
  return (record.records?.requires ?? []).some((rule) => possible(rule)?.every((value) => !rule.values.includes(value))) ||
    (record.records?.excludes ?? []).some((rule) => possible(rule)?.every((value) => rule.values.includes(value)));
}

export function completeHandoverContexts(corpus, rulings, op, members) {
  const consumerInputs = inputsOf(op.contract).map((i) => i.member);
  for (const record of members) {
    if (record.kind !== recordKind("record_identity") || !record.source.handed_over_by) continue;
    const [section, name] = record.member.split(/:(.*)/s);
    const taken = record.source.handed_over_by.filter((entry) => !refusedByRecordRules(corpus, rulings, record, entry));
    if (!taken.length) { delete record.source.handed_over_by; continue; }
    record.source.handed_over_by = taken.map(({ operation, returns }) => {
      const entry = { operation, returns };
      const producer = corpus.operations.get(operation);
      if (!producer) return entry;
      const { nested, at, inputs: candidates } = handoverCandidates(producer, op, record.member);
      const bindings = new Map();
      const bind = (input, fromProducer, origin) => {
        const held = bindings.get(input);
        if (held && held.from_producer !== fromProducer) fail("handover_context_conflict", { op: op.key, member: record.member, operation, input, origin });
        if (!held) bindings.set(input, { input, from_producer: fromProducer });
      };
      if (nested) {
        for (const [made, here, index] of sharedPath(producer, op)) if (index < at) bind(`${PARAMETERS.path}:${here}`, `${PARAMETERS.path}:${made}`, "shared-path");
        if (returns === `${HEADER}${LOCATION_HEADER}`) {
          for (const read of readsOf(producer.contract)) {
            const target = corpus.operations.get(`${PLANE_DIRECTORY[read.plane]}/${read.spotultra_id}`);
            if (!target) continue;
            for (const [there, here, index] of sharedPath(target, op)) {
              const declared = index < at && (read.bindings ?? []).find((b) => b.to === `${PATH_BINDING}${there}` && b.from.startsWith(PATH_BINDING));
              if (declared) bind(`${PARAMETERS.path}:${here}`, `${PARAMETERS.path}:${declared.from.slice(PATH_BINDING.length)}`, "contract-read");
            }
          }
        }
      }
      const rows = (rulings.handover_contexts ?? []).filter(
        (row) => row.producer === operation && row.sections.includes(section) && row.members.includes(leafOf(name)) &&
          row.context.every((b) => consumerInputs.includes(b.input)),
      );
      if (rows.length > 1) fail("handover_context_rulings_overlap", rows.map((row) => row.id));
      for (const row of rows) {
        row.used += 1;
        for (const b of row.context) bind(b.input, b.from_producer, row.id);
      }
      const context = consumerInputs.map((input) => bindings.get(input)).filter(Boolean);
      const unbound = candidates.filter((input) => !bindings.has(input))
        .map((input) => ({ input, why: unboundReason(nested) }));
      if (context.length) entry.context = context;
      if (unbound.length) entry.unbound = unbound;
      if (rows.length) Object.assign(entry, { basis: rulingBasis(rows[0].id), reason: rows[0].reason });
      return entry;
    });
  }
}

export function otherKindHandover(corpus, producer, consumer, record) {
  const [section, name] = record.member.split(/:(.*)/s);
  if (section !== PARAMETERS.path || producer.contract.host !== consumer.contract.host) return null;
  const p = segmentsOf(producer.contract.path);
  const c = segmentsOf(consumer.contract.path);
  const at = c.indexOf(`{${name}}`);
  let i = 0;
  while (i < Math.min(p.length, c.length) && ((isParameter(p[i]) && isParameter(c[i])) || (!isParameter(p[i]) && !isParameter(c[i]) && p[i].toLowerCase() === c[i].toLowerCase()))) i += 1;
  if (!(i + 1 < at && i + 1 < p.length && !isParameter(p[i]) && !isParameter(c[i]) && isParameter(p[i + 1]) && isParameter(c[i + 1]))) return null;
  const own = { producer: p[i].toLowerCase(), consumer: c[i].toLowerCase() };
  const consumerKinds = new Set([own.consumer]);
  const source = record.source.collection ? segmentsOf(record.source.collection) : [];
  if (source.length > i && !isParameter(source[i])) consumerKinds.add(source[i].toLowerCase());
  const producerKinds = new Set([own.producer]);
  for (const read of readsOf(producer.contract)) {
    const target = corpus.operations.get(`${PLANE_DIRECTORY[read.plane]}/${read.spotultra_id}`);
    const bound = (read.bindings ?? []).find((b) => b.from === `${PATH_BINDING}${parameterName(p[i + 1])}` && b.to.startsWith(PATH_BINDING));
    if (!target || !bound) continue;
    const t = segmentsOf(target.contract.path);
    const index = t.indexOf(`{${bound.to.slice(PATH_BINDING.length)}}`);
    if (index > 0 && !isParameter(t[index - 1])) producerKinds.add(t[index - 1].toLowerCase());
  }
  if (consumerKinds.has(own.producer) || producerKinds.has(own.consumer)) return null;
  return { input: `${PARAMETERS.path}:${parameterName(c[i + 1])}`, producer_collection: p[i], collection: c[i] };
}

export function completeIdentities(corpus, indexes, rulings, op, members) {
  for (const record of members) {
    if (record.kind !== recordKind("record_identity")) continue;
    const supplier = corpus.operations.get(record.source.operation);
    const collection = collectionKey(supplier.contract.host, segmentsOf(supplier.contract.path));
    const parameter = leafOf(record.member.split(/:(.*)/s)[1]);
    const records = recordsFromPath(supplier.contract, record.source.records);
    const identity = record.source.identity.slice(records.prefix.length);
    const ruled = (rulings.handovers ?? []).filter(
      (row) => row.collection === collection && (row.parameter === undefined || row.parameter === parameter),
    );
    for (const row of ruled) row.used += 1;
    const found = [
      ...ruled.flatMap((row) => copy(row.handed_over_by)),
      ...(record.source.handed_over_by ?? []),
      ...(indexes.handovers.get(`${collection}#${parameter}`) ?? []),
      ...(indexes.handovers.get(`${collection}@${identity}`) ?? []),
    ];
    const unique = [];
    for (const entry of found) {
      if (unique.some((e) => e.operation === entry.operation && e.returns === entry.returns)) continue;
      const producer = corpus.operations.get(entry.operation);
      if (producer && otherKindHandover(corpus, producer, op, record)) continue;
      unique.push(entry);
    }
    if (unique.length) record.source.handed_over_by = unique;
    else delete record.source.handed_over_by;
  }
}
