import { exclusion } from "../config/policy.mjs";
import { byCodeUnit, byNumberedCodeUnit } from "../order.mjs";
import { exclusionKey } from "./keys.mjs";

export function identity(sourceId, key) {
  return `${sourceId} ${key}`;
}

export function described(entry) {
  return { basis: entry.basis, coveredBy: entry.coveredBy, date: entry.date, evidence: entry.evidence };
}

export function exclusionIndex(sources) {
  const index = new Map();
  for (const source of sources) {
    for (const entry of source.exclusions ?? []) {
      const key = exclusionKey(source.match, entry);
      index.set(identity(source.id, key), { source, key, entry });
    }
  }
  return index;
}

export function splitExcluded(unmatched, index) {
  const kept = [];
  const excluded = [];
  for (const record of unmatched) (index.has(identity(record.source, record.key)) ? excluded : kept).push(record);
  return { kept, excluded };
}

function liveMatches(pairs) {
  const matches = new Map();
  for (const pair of pairs) {
    if (!pair.upstream || pair.operation.retirement) continue;
    const id = identity(pair.source.id, pair.key);
    if (!matches.has(id)) matches.set(id, []);
    matches.get(id).push(`${pair.operation.plane}/${pair.operation.id}`);
  }
  return matches;
}

function byReview(left, right) {
  return byCodeUnit(left.plane, right.plane) || byCodeUnit(left.source, right.source) || byCodeUnit(left.key, right.key) || byCodeUnit(left.reason, right.reason);
}

export function exclusionReview(index, pairs, upstreamBySource, corpus) {
  const operations = new Map(corpus.map((operation) => [`${operation.plane}/${operation.id}`, operation]));
  const matches = liveMatches(pairs);
  const review = [];
  for (const [id, { source, key, entry }] of index) {
    const base = { plane: source.plane, source: source.id, key };
    const published = upstreamBySource.get(source.id);
    if (published && !published.has(key)) review.push({ ...base, reason: exclusion.review.missing, exclusion: described(entry) });
    const matched = matches.get(id);
    if (matched) review.push({ ...base, reason: exclusion.review.matched, corpus: [...matched].sort(byNumberedCodeUnit), exclusion: described(entry) });
    if (entry.coveredBy !== undefined) {
      const covering = operations.get(entry.coveredBy);
      if (!covering || covering.retirement) review.push({ ...base, reason: exclusion.review.cover, corpus: [entry.coveredBy], exclusion: described(entry) });
    }
  }
  return review.sort(byReview);
}
