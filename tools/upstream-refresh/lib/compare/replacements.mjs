import { messages, format } from "../config/text.mjs";
import { classes, replacement } from "../config/policy.mjs";
import { byNumberedCodeUnit } from "../order.mjs";
import { discriminators, normalisedPath, routeKey } from "./keys.mjs";

const RETIRING = new Set(replacement.retiring.map((role) => classes[role]));
const LIVE = new Set(replacement.live.map((role) => classes[role]));

function stem(operationId, release) {
  return (operationId ?? "").replace(release.suffixPattern, "").replace(/[_\s]/g, "").toLowerCase();
}

function route(record) {
  return routeKey(record.method, record.pathKey ?? record.path);
}

function sharedPrefix(left, right) {
  const a = normalisedPath(left).split("/");
  const b = normalisedPath(right).split("/");
  let count = 0;
  while (count < a.length && a[count] === b[count]) count += 1;
  return count;
}

function nearest(candidates, pathKey) {
  const required = normalisedPath(pathKey).split("/").length - 1;
  return candidates.filter((candidate) => sharedPrefix(pathKey, candidate.pathKey ?? candidate.path) >= required);
}

function isVariant(record, release) {
  return discriminators(record.pathKey ?? "").some((pair) => release.variantPattern.test(pair));
}

function linkedKeys(record, upstreamRecords, sources) {
  const source = sources.find((candidate) => candidate.id === record.source);
  if (!source?.pageBase || !record.deprecation) return [];
  const base = new URL(source.pageBase).pathname;
  const pages = record.deprecation.links.filter((link) => link.startsWith(base)).map((link) => link.slice(base.length).replace(/\/$/, ""));
  return upstreamRecords.filter((upstream) => pages.includes(upstream.evidence?.page)).map((upstream) => upstream.key);
}

function corpusCandidates(record, live, upstreamRecords, context) {
  const { release, sources } = context;
  const others = live.filter((candidate) => candidate.plane === record.plane && `${candidate.plane}/${candidate.id}` !== `${record.plane}/${record.id}`);
  const flags = release.switches.join(messages.display.alternative);
  const found = [];
  const twins = others.filter((candidate) => route(candidate.upstream) === route(record.upstream ?? record) && !isVariant(candidate.upstream, release));
  for (const twin of twins) found.push({ target: `${twin.plane}/${twin.id}`, reason: format(messages.replacements.releasedTwin, flags) });
  const linked = new Set(linkedKeys(record, upstreamRecords, sources));
  for (const candidate of others.filter((other) => linked.has(other.key))) found.push({ target: `${candidate.plane}/${candidate.id}`, reason: messages.replacements.deprecationNotice });
  const stems = others.filter((candidate) => stem(candidate.operationId, release) === stem(record.operationId, release) && !isVariant(candidate.upstream, release));
  for (const candidate of nearest(stems, record.upstream?.pathKey ?? record.path)) found.push({ target: `${candidate.plane}/${candidate.id}`, reason: format(messages.replacements.sameStem, flags) });
  return found;
}

function upstreamCandidates(record, fresh, release) {
  const samePlane = fresh.filter((candidate) => candidate.plane === record.plane);
  const sameRoute = samePlane.filter((candidate) => route(candidate) === route(record.upstream ?? record) && !isVariant(candidate, release));
  const sameStem = nearest(samePlane.filter((candidate) => stem(candidate.operationId, release) === stem(record.operationId, release)), record.path);
  return [...new Set([...sameRoute, ...sameStem])].map((candidate) => ({ upstream: `${candidate.source} ${candidate.key}`, reason: messages.replacements.upstreamOnly }));
}

function unique(candidates, field) {
  const seen = new Map();
  for (const candidate of candidates) {
    const existing = seen.get(candidate[field]);
    if (existing) existing.reasons.push(candidate.reason);
    else seen.set(candidate[field], { [field]: candidate[field], reasons: [candidate.reason] });
  }
  return [...seen.values()].sort((left, right) => byNumberedCodeUnit(left[field], right[field]));
}

export function replacementCandidates(classified, fresh, upstreamRecords, context) {
  const live = classified.filter((record) => LIVE.has(record.class));
  return classified
    .filter((record) => RETIRING.has(record.class))
    .map((record) => ({
      operation: `${record.plane}/${record.id}`,
      class: record.class,
      corpus: unique(corpusCandidates(record, live, upstreamRecords, context), "target"),
      upstream: unique(upstreamCandidates(record, fresh, context.release), "upstream"),
    }));
}
