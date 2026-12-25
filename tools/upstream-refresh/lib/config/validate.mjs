import { effectiveConfig } from "./effective.mjs";
import { releaseSwitchesProblem, validReleaseSwitches } from "./release.mjs";
import { argumentRules, aspects, documentSyntax, exclusion, formats, matching, pages as pagePolicy, readingTexts, sourceKinds } from "./policy.mjs";
import { messages, format } from "./text.mjs";
import { exclusionKey } from "../compare/keys.mjs";
import { refProblem } from "../git.mjs";

const KINDS = { [sourceKinds.git]: [formats.swagger, formats.endpoint], [sourceKinds.learn]: [formats.learn] };
const MATCHES = new Set(Object.values(matching.modes));
const ASPECTS = new Set(Object.values(aspects));
const ID = new RegExp(argumentRules.sourceId);
const DATE = new RegExp(argumentRules.date);
const CORPUS_ID = new RegExp(exclusion.corpusId);
const FIELDS = new Set(exclusion.fields);
const READING_TEXTS = new Set(readingTexts);

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isText(value) {
  return typeof value === "string" && value.length > 0;
}

function isTextList(value) {
  return Array.isArray(value) && value.length > 0 && value.every(isText);
}

function isWhole(value, minimum) {
  return Number.isInteger(value) && value >= minimum;
}

function isUrl(value) {
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function isDate(value) {
  const match = typeof value === "string" ? DATE.exec(value) : null;
  return Boolean(match) && new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))).toISOString().slice(0, 10) === value;
}

function requireAll(problems, checks) {
  for (const [ok, message] of checks) if (!ok) problems.push(message);
}

function validReading(reading) {
  if (!isObject(reading) || !isText(reading.match)) return false;
  const { match, byHand, ...texts } = reading;
  return (byHand === undefined || byHand === true) && Object.entries(texts).every(([key, value]) => READING_TEXTS.has(key) && isText(value));
}

function validPages(config) {
  const { pages } = config;
  const taken = (Array.isArray(config.sources) ? config.sources : []).some((source) => source?.id === pages?.id);
  return ID.test(pages?.id ?? "") && !taken && pagePolicy.fields.every((name) => isText(pages.fields?.[name])) && isWhole(pages.requestIntervalMs, 0);
}

function generalProblems(config) {
  const problems = [];
  requireAll(problems, [
    [isText(config.corpus?.index) && isText(config.corpus?.contract), messages.validate.corpusFiles],
    [isText(config.corpus?.retired) && isText(config.corpus?.replacedBy) && isText(config.corpus?.replacement), messages.validate.retirement],
    [isText(config.corpus?.annotations?.id) && isText(config.corpus?.annotations?.plane), messages.validate.annotations],
    [isObject(config.planes) && Object.keys(config.planes).length > 0 && Object.values(config.planes).every((plane) => isText(plane?.specPlane)), messages.validate.planes],
    [validReleaseSwitches(config.release?.switches), releaseSwitchesProblem],
    [isTextList(config.formats?.[formats.swagger]?.longRunning) && isText(config.formats?.[formats.swagger]?.discriminatorValue), messages.validate.swagger],
    [config.formats?.[formats.swagger] === undefined || (isTextList(config.formats[formats.swagger]?.methods) && isTextList(config.formats[formats.swagger]?.pathSections)), messages.validate.swaggerOperations],
    [isText(config.formats?.[formats.learn]?.pageKinds?.operation) && Array.isArray(config.formats?.[formats.learn]?.pageKinds?.other), messages.validate.learnKinds],
    [["parameters", "headers", "body", "responses", "definitions", "operations"].every((name) => isText(config.formats?.[formats.learn]?.sections?.[name])), messages.validate.learnSections],
    [isWhole(config.fetch?.retries, 1) && isWhole(config.fetch?.backoffMs, 0) && isWhole(config.fetch?.requestTimeoutMs, 1) && isWhole(config.fetch?.gitTimeoutMs, 1), messages.validate.fetchLimits],
    [isWhole(config.comparison?.rulesVersion, 1), messages.validate.rulesVersion],
    [isWhole(config.comparison?.errorStatus, 100) && config.comparison.errorStatus <= 599, messages.validate.errorStatus],
    [typeof config.comparison?.maximumDropShare === "number" && config.comparison.maximumDropShare > 0 && config.comparison.maximumDropShare <= 1, messages.validate.maximumDrop],
    [["deprecationPatterns", "noticePatterns", "previewPatterns"].every((name) => isTextList(config.lifecycle?.[name])), messages.validate.lifecyclePatterns],
    [isText(config.lifecycle?.datePattern) && isText(config.lifecycle?.linkPattern), messages.validate.lifecycleMatchers],
    [isWhole(config.lifecycle?.window, 1) && isWhole(config.lifecycle?.statementLength, 1), messages.validate.lifecycleLimits],
    [Array.isArray(config.sources), messages.validate.sourceList],
    [validPages(config), messages.validate.pages],
    [Array.isArray(config.pages?.readings) && config.pages.readings.length > 0 && config.pages.readings.every(validReading), messages.validate.pageReadings],
  ]);
  return problems;
}

function fileProblems(source) {
  const files = source.files;
  if (!isObject(files)) return [messages.validate.missingFiles];
  if (isText(files.glob)) return files.list === undefined ? [] : [messages.validate.globAndList];
  if (!isTextList(files.list) || !files.list.every((file) => file.includes("/{version}/"))) return [messages.validate.invalidFiles];
  return isText(files.version) ? [] : [messages.validate.missingVersion];
}

function gitProblems(source) {
  const problems = [];
  const ref = refProblem(source.ref);
  requireAll(problems, [
    [isText(source.repository) && !source.repository.startsWith("-"), messages.validate.repository],
    [!ref, format(messages.validate.ref, ref)],
    [isText(source.location) && source.location.includes("{commit}") && source.location.includes("{file}"), messages.validate.location],
    [source.sparse === undefined || (isTextList(source.sparse) && source.sparse.every((entry) => !entry.startsWith("-") && !entry.split("/").includes(".."))), messages.validate.sparse],
  ]);
  return [...problems, ...fileProblems(source)];
}

function learnProblems(source) {
  const problems = [];
  requireAll(problems, [
    [isUrl(source.toc), messages.validate.toc],
    [isUrl(source.pageBase) && source.pageBase.endsWith("/"), messages.validate.pageBase],
    [isWhole(source.requestIntervalMs, 0), messages.validate.interval],
  ]);
  return problems;
}

function exclusionLabel(entry) {
  if (isText(entry.operationId)) return entry.operationId;
  if (isText(entry.method) || isText(entry.path)) return `${entry.method ?? ""} ${entry.path ?? ""}`.trim();
  return messages.display.missingId;
}

function identifies(source, entry) {
  if (source.match === matching.modes.operation) return isText(entry.operationId) && entry.method === undefined && entry.path === undefined;
  return documentSyntax.methods.includes(entry.method) && isText(entry.path) && entry.path.startsWith("/") && entry.operationId === undefined;
}

function coveredByProblem(entry, config, index, label) {
  const covered = entry.basis === exclusion.covered;
  if (!covered) return entry.coveredBy === undefined ? null : format(messages.validate.exclusionUncovered, index, label, exclusion.covered);
  const match = typeof entry.coveredBy === "string" ? CORPUS_ID.exec(entry.coveredBy) : null;
  return match && isObject(config.planes) && config.planes[match[1]] ? null : format(messages.validate.exclusionCoveredBy, index, label, exclusion.covered);
}

function exclusionEntryProblems(source, config, entry, index) {
  const label = exclusionLabel(entry);
  const unknown = Object.keys(entry).filter((key) => !FIELDS.has(key));
  const identity = source.match === matching.modes.operation
    ? format(messages.validate.exclusionOperation, index, label)
    : format(messages.validate.exclusionRoute, index, label, documentSyntax.methods.join(", "), source.match);
  const problems = [];
  requireAll(problems, [
    [!unknown.length, format(messages.validate.exclusionKeys, index, label, unknown.join(", "), exclusion.fields.join(", "))],
    [identifies(source, entry), identity],
    [exclusion.bases.includes(entry.basis), format(messages.validate.exclusionBasis, index, label, entry.basis, exclusion.bases.join(", "))],
    [isDate(entry.date), format(messages.validate.exclusionDate, index, label)],
    [isText(entry.evidence) && entry.evidence.trim().length > 0, format(messages.validate.exclusionEvidence, index, label)],
  ]);
  const covered = coveredByProblem(entry, config, index, label);
  if (covered) problems.push(covered);
  return problems;
}

function exclusionProblems(source, config) {
  if (source.exclusions === undefined) return [];
  if (!Array.isArray(source.exclusions)) return [messages.validate.exclusionList];
  const problems = [];
  const seen = new Map();
  for (const [index, entry] of source.exclusions.entries()) {
    if (!isObject(entry)) {
      problems.push(format(messages.validate.exclusionObject, index));
      continue;
    }
    problems.push(...exclusionEntryProblems(source, config, entry, index));
    if (!MATCHES.has(source.match) || !identifies(source, entry)) continue;
    const key = exclusionKey(source.match, entry);
    if (seen.has(key)) problems.push(format(messages.validate.exclusionDuplicate, index, exclusionLabel(entry), seen.get(key), key));
    else seen.set(key, index);
  }
  return problems;
}

function sourceProblems(source, config, seen) {
  const problems = [];
  requireAll(problems, [
    [ID.test(source.id ?? "") && !seen.has(source.id), messages.validate.sourceId],
    [isObject(config.planes) && Boolean(config.planes[source.plane]), format(messages.validate.plane, source.plane)],
    [Boolean(KINDS[source.kind]), format(messages.validate.kind, source.kind)],
    [(KINDS[source.kind] ?? []).includes(source.format), format(messages.validate.format, source.format, source.kind)],
    [MATCHES.has(source.match), format(messages.validate.match, source.match)],
    [Array.isArray(source.compare) && source.compare.every((aspect) => ASPECTS.has(aspect)), format(messages.validate.aspects, source.compare)],
    [source.derived === undefined || (source.match === matching.modes.operation && isObject(source.derived)), messages.validate.derived],
    [source.format !== formats.endpoint || isObject(source.bases), messages.validate.bases],
  ]);
  if (source.kind === sourceKinds.git) problems.push(...gitProblems(source));
  if (source.kind === sourceKinds.learn) problems.push(...learnProblems(source));
  problems.push(...exclusionProblems(source, config));
  return problems;
}

export function configurationProblems(config) {
  return effectiveConfigurationProblems(effectiveConfig(config));
}

export function effectiveConfigurationProblems(config) {
  if (!isObject(config)) return [messages.validate.configObject];
  const problems = generalProblems(config);
  const seen = new Set();
  (Array.isArray(config.sources) ? config.sources : []).forEach((source, index) => {
    const label = `sources[${index}] (${source?.id ?? messages.display.missingId})`;
    if (!isObject(source)) problems.push(format(messages.validate.sourceObject, label));
    else problems.push(...sourceProblems(source, config, seen).map((problem) => `${label}: ${problem}`));
    seen.add(source?.id);
  });
  return problems;
}
