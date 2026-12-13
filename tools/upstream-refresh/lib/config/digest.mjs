import { effectiveConfig } from "./effective.mjs";
import { aspects, classes, documentSyntax, errorAspect, exclusion, formats, matching, replacement } from "./policy.mjs";
import { exclusionKey } from "../compare/keys.mjs";
import { sha256 } from "../digest.mjs";
import { canonicalJson } from "../json.mjs";
import { byCodeUnit } from "../order.mjs";

function membership(values) {
  return [...new Set(values)].sort();
}

function corpusReader(config) {
  const { swaggerStatus, root, object, path, query, header, body, form, months, deprecatedFlagStatement } = documentSyntax;
  const { methods, pathSections, longRunning, discriminatorValue } = config.formats[formats.swagger];
  return {
    layout: config.corpus,
    swagger: { methods, pathSections, longRunning: membership(longRunning), discriminatorValue },
    syntax: { swaggerStatus, root, object, path, query, header, body, form, months, deprecatedFlagStatement },
  };
}

function upstreamReader(config, source) {
  const { methods, learnRequest, endpointRequest, learnStatus, fields, columns, fence, sectionLevel, definitionLevel, required, arraySuffix, array, string } = documentSyntax;
  if (source.format === formats.endpoint) return { endpointRequest, methods: membership(methods) };
  if (source.format === formats.learn) {
    const { sections, pageKinds } = config.formats[source.format];
    return { learnRequest, learnStatus, methods: membership(methods), fields, columns, fence, sectionLevel, definitionLevel, required, arraySuffix, array, string,
      sections, operation: pageKinds.operation, other: membership(pageKinds.other) };
  }
  return {};
}

// Which upstream operations are excluded, and what covers them, decides what the comparison reports;
// the dates and evidence sentences are shown but do not, so rewording them keeps the digest.
function exclusionSettings(source) {
  return (source.exclusions ?? [])
    .map((entry) => ({ key: exclusionKey(source.match, entry), basis: entry.basis, coveredBy: entry.coveredBy ?? null }))
    .sort((left, right) => byCodeUnit(left.key, right.key));
}

function classificationSettings(config, source, corpus) {
  const { fetchOnly, ...matchRules } = matching;
  const settings = { ...Object.fromEntries(Object.entries(source).filter(([key]) => !fetchOnly.includes(key))), exclusions: exclusionSettings(source) };
  return {
    rulesVersion: config.comparison.rulesVersion,
    errorStatus: config.comparison.errorStatus,
    classification: { matching: matchRules, classes, replacement: { retiring: membership(replacement.retiring), live: membership(replacement.live) }, aspects, errorAspect, exclusion: { covered: exclusion.covered, review: exclusion.review } },
    corpus,
    plane: config.planes[source.plane],
    release: config.release,
    upstream: upstreamReader(config, source),
    lifecycle: config.lifecycle,
    source: settings,
  };
}

export function effectiveDigests(config) {
  const corpus = corpusReader(config);
  return Object.fromEntries(config.sources.map((source) => [source.id, sha256(canonicalJson(classificationSettings(config, source, corpus)))]));
}

export function configurationDigests(raw) {
  return effectiveDigests(effectiveConfig(raw));
}
