import { classes } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";
import { differenceKey, differences, isErrorDifference } from "./diff.mjs";
import { described, identity } from "./exclusions.mjs";
import { locate, locateIn } from "./match.mjs";

function deprecation(lifecycle, asOf) {
  return {
    date: lifecycle.date,
    datePassed: lifecycle.date === null ? null : lifecycle.date <= asOf,
    statement: lifecycle.statement,
    links: lifecycle.links,
  };
}

function upstreamSummary(upstream) {
  return {
    operationId: upstream.operationId,
    method: upstream.method,
    pathKey: upstream.pathKey,
    evidence: upstream.evidence,
    onlyInVersion: upstream.onlyInVersion,
    duplicates: upstream.duplicates,
  };
}

function corpusSummary(operation) {
  return { plane: operation.plane, id: operation.id, operationId: operation.operationId, method: operation.method, path: operation.contractPath, spec: operation.spec };
}

function unmatchedClass(operation, context) {
  if (!context.previous) return { class: classes.removed, previouslyPublished: null };
  const earlier = locate(context.release, context.previous, operation);
  if (!earlier) return { class: classes.unresolved, previouslyPublished: false };
  return { class: classes.removed, previouslyPublished: true, previousMatchedBy: earlier.matchedBy, previousEvidence: earlier.record.evidence };
}

function earlierRecord(pair, context) {
  const catalogue = context.previous?.find((candidate) => candidate.source.id === pair.source.id);
  if (!catalogue) return null;
  return catalogue.byKey.get(pair.key) ?? locateIn(context.release, catalogue, pair.operation)?.record ?? null;
}

function untouchedSinceCorpus(operation, upstream) {
  const updated = Date.parse(upstream.evidence?.updated ?? "");
  const written = Date.parse(operation.spec.lastUpdated ?? "");
  return Number.isFinite(updated) && Number.isFinite(written) && updated < written;
}

function knownDifferences(operation, upstream, earlier, compare, found) {
  if (earlier) return new Set(differences(operation, earlier, compare.aspects, compare.settings).map(differenceKey));
  if (untouchedSinceCorpus(operation, upstream)) return new Set(found.map(differenceKey));
  return new Set();
}

function matchedClass(pair, context) {
  const { operation, source, key, upstream, derived } = pair;
  const compare = { aspects: source.compare, settings: context.settings };
  const found = derived ? [] : differences(operation, upstream, compare.aspects, compare.settings);
  const earlier = earlierRecord(pair, context);
  const knownBefore = knownDifferences(operation, upstream, earlier, compare, found);
  const significant = found.filter((difference) => !isErrorDifference(difference));
  const fresh = significant.filter((difference) => !knownBefore.has(differenceKey(difference)));
  const result = {
    source: source.id,
    key,
    matchedBy: pair.matchedBy,
    releaseSwitch: pair.releaseSwitch,
    derivedFrom: derived ? upstream.operationId : undefined,
    upstream: upstreamSummary(upstream),
    differences: significant,
    errorDifferences: found.filter(isErrorDifference),
  };
  if (earlier) result.upstreamChanges = derived ? [] : differences(earlier, upstream, compare.aspects, compare.settings);
  if (upstream.lifecycle.deprecated) return { ...result, class: classes.deprecated, deprecation: deprecation(upstream.lifecycle, context.asOf) };
  if (fresh.length) return { ...result, class: classes.changed };
  if (significant.length) return { ...result, class: classes.divergent };
  return { ...result, class: classes.unchanged };
}

function retiredClass(pair) {
  const published = pair.upstream ? { source: pair.source.id, key: pair.key, matchedBy: pair.matchedBy, upstream: upstreamSummary(pair.upstream) } : {};
  return { ...published, class: classes.retired, replacedBy: pair.operation.retirement.replacedBy, republished: Boolean(pair.upstream) };
}

function classOf(pair, context) {
  if (pair.operation.retirement) return retiredClass(pair);
  return pair.upstream ? matchedClass(pair, context) : unmatchedClass(pair.operation, context);
}

export function classifyCorpus(pairs, context) {
  return pairs.map((pair) => ({ ...corpusSummary(pair.operation), ...classOf(pair, context) }));
}

function byPlaneSourceKey(left, right) {
  return byCodeUnit(left.plane, right.plane) || byCodeUnit(left.source, right.source) || byCodeUnit(left.key, right.key);
}

export function classifyNew(unmatched, context) {
  const published = (upstream) => Boolean(context.previous.find((catalogue) => catalogue.source.id === upstream.source)?.byKey.get(upstream.key));
  return [...unmatched].sort(byPlaneSourceKey).map((upstream) => ({
    plane: upstream.plane,
    source: upstream.source,
    key: upstream.key,
    class: classes.new,
    ...upstreamSummary(upstream),
    preview: upstream.lifecycle.preview,
    deprecated: upstream.lifecycle.deprecated,
    previouslyPublished: context.previous ? published(upstream) : null,
  }));
}

export function classifyExcluded(excluded, index) {
  return [...excluded].sort(byPlaneSourceKey).map((upstream) => ({
    plane: upstream.plane,
    source: upstream.source,
    key: upstream.key,
    ...upstreamSummary(upstream),
    exclusion: described(index.get(identity(upstream.source, upstream.key)).entry),
  }));
}
