import { matching } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";
import { RELEASED_ROUTE } from "../vocabulary.mjs";
import { discriminators, matchKey, queryKey } from "./keys.mjs";

function corpusKey(source, operation) {
  const operationId = source.derived?.[operation.operationId] ?? operation.operationId;
  return matchKey(source.match, { ...operation, operationId });
}

function releasedForm(release, method, pathKey) {
  const pairs = discriminators(pathKey);
  const switches = pairs.filter((pair) => release.switchPattern.test(pair));
  if (switches.length > 1 || switches.some((pair) => release.variantPattern.test(pair))) return null;
  const others = pairs.filter((pair) => !release.switchPattern.test(pair));
  return { key: queryKey(method, pathKey, others), releaseSwitch: switches[0] ?? null };
}

function releasedIndex(release, byKey) {
  const index = new Map();
  for (const key of [...byKey.keys()].sort(byCodeUnit)) {
    const record = byKey.get(key);
    const form = releasedForm(release, record.method, record.pathKey);
    if (!form) continue;
    if (!index.has(form.key)) index.set(form.key, []);
    index.get(form.key).push({ key, record, releaseSwitch: form.releaseSwitch });
  }
  return index;
}

export function createCatalogue(release, source, byKey) {
  return { source, byKey, released: source.match === matching.modes.query ? releasedIndex(release, byKey) : new Map() };
}

function exactMatch(catalogue, operation) {
  const key = corpusKey(catalogue.source, operation);
  const record = catalogue.byKey.get(key);
  return record ? { key, record, matchedBy: matching.exact } : null;
}

function releasedMatch(release, catalogue, operation) {
  if (catalogue.source.match !== matching.modes.query) return null;
  const form = releasedForm(release, operation.method, operation.pathKey);
  if (!form) return null;
  const found = (catalogue.released.get(form.key) ?? []).find((candidate) => (candidate.releaseSwitch === null) !== (form.releaseSwitch === null));
  if (!found) return null;
  return { key: found.key, record: found.record, matchedBy: RELEASED_ROUTE, releaseSwitch: { corpus: form.releaseSwitch, upstream: found.releaseSwitch } };
}

export function locateIn(release, catalogue, operation) {
  return exactMatch(catalogue, operation) ?? releasedMatch(release, catalogue, operation);
}

export function locate(release, catalogues, operation) {
  const candidates = catalogues.filter((catalogue) => catalogue.source.plane === operation.plane);
  for (const finder of [(catalogue) => exactMatch(catalogue, operation), (catalogue) => releasedMatch(release, catalogue, operation)]) {
    for (const catalogue of candidates) {
      const found = finder(catalogue);
      if (found) return { catalogue, ...found };
    }
  }
  return null;
}

export function matchOperations(release, corpus, catalogues) {
  const matched = new Set();
  const pairs = corpus.map((operation) => {
    const found = locate(release, catalogues, operation);
    if (!found) return { operation, upstream: null };
    const { source } = found.catalogue;
    matched.add(`${source.id} ${found.key}`);
    return { operation, source, key: found.key, upstream: found.record, matchedBy: found.matchedBy, releaseSwitch: found.releaseSwitch, derived: Boolean(source.derived?.[operation.operationId]) };
  });
  const unmatched = catalogues.flatMap((catalogue) =>
    [...catalogue.byKey.entries()].filter(([key]) => !matched.has(`${catalogue.source.id} ${key}`)).map(([, record]) => record),
  );
  return { pairs, unmatched };
}
