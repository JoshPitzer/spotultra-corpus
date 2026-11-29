import cli from "../cli.json" with { type: "json" };
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { readJson } from "../files.mjs";
import { checkEntry } from "./entry.mjs";
import { isObject, matches } from "./fields.mjs";
import { checkPlaneIds } from "./plane-ids.mjs";
import { problemList } from "./problems.mjs";
import { stepOf, changesOperation, kindOf } from "./steps.mjs";

function checkSource(problems, request, checked, { config }, options) {
  const reading = checked.filter(({ rule }) => rule.step === stepOf(config.request, "readUpstream"));
  if (request.source === undefined) {
    if (reading.length) problems.add("request", "source", fill(diagnostics.upstreamSourceRequired, { entries: reading.map(({ where }) => where).join(", ") }));
    if (request.base !== undefined) problems.add("request", "base", diagnostics.unexpectedBase);
  } else {
    const source = config.refresh.sources.find((candidate) => candidate.id === request.source);
    if (!source || source.format !== config.request.sourceFormat) problems.add("request", "source", fill(diagnostics.invalidSource, { value: JSON.stringify(request.source), format: config.request.sourceFormat, file: config.upstreamConfig }));
    else for (const { entry, where } of reading) if (entry.plane !== source.plane) problems.add(where, "plane", fill(diagnostics.sourcePlaneMismatch, { plane: entry.plane, source: source.id, sourcePlane: source.plane }));
    if (!matches(request.commit, config.request.commit)) problems.add("request", "commit", diagnostics.upstreamCommitRequired);
    if (!options.cache) problems.add("request", "source", fill(diagnostics.cacheRequired, { option: cli.options.cache }));
  }
  if (request.base !== undefined && !matches(request.base, config.request.commit)) problems.add("request", "base", diagnostics.commitRequired);
  if (request.base !== undefined && !options.baseCache) problems.add("request", "base", fill(diagnostics.baseCacheRequired, { option: cli.options.baseCache, base: request.base }));
  if (request.base === undefined && options.baseCache) problems.add("request", "base", fill(diagnostics.unexpectedBaseCache, { option: cli.options.baseCache }));
}

function checkNamed(problems, checked, config) {
  const seen = new Map();
  const retiring = new Map(checked.filter(({ rule }) => rule.step === stepOf(config.request, "retire")).map(({ entry, where }) => [`${entry.plane}/${entry.id}`, where]));
  for (const { entry, rule, where } of checked) {
    const name = `${entry.plane}/${entry.id}`;
    const key = `${kindOf(rule)}|${name}`;
    if (seen.has(key)) problems.add(where, "id", fill(diagnostics.duplicateAction, { name, where: seen.get(key) }));
    else seen.set(key, where);
    if (rule.step !== stepOf(config.request, "retire") && retiring.has(name)) problems.add(where, "id", fill(diagnostics.retiredConflict, { name, where: retiring.get(name), action: entry.action }));
  }
}

function checkPins(problems, request, checked, context) {
  const { config } = context;
  const changing = new Set(checked.filter(({ rule }) => changesOperation(rule)).map(({ entry }) => `${entry.plane}/${entry.id}`));
  checkPlaneIds(problems, "request", config.request.sections.pin, request[config.request.sections.pin], { ...context, allowEmpty: true }).forEach((value, position) => {
    if (changing.has(value)) problems.add("request", `${config.request.sections.pin}[${position}]`, fill(diagnostics.pinnedConflict, { value, section: config.request.sections.operations }));
  });
}

function retiringOf(operations, config) {
  const retires = (entry) => isObject(entry) && Object.hasOwn(config.request.actions, entry.action) && config.request.actions[entry.action].step === stepOf(config.request, "retire");
  return new Set(operations.filter(retires).map((entry) => `${entry.plane}/${entry.id}`));
}

export function validateRequest({ request, file, index, config, options }) {
  const problems = problemList(file);
  if (!isObject(request)) {
    problems.add("request", "", diagnostics.objectRequest);
    problems.raise();
  }
  const operations = Array.isArray(request[config.request.sections.operations]) ? request[config.request.sections.operations] : [];
  const context = { index, config, retiring: retiringOf(operations, config) };
  if (!operations.length) problems.add("request", config.request.sections.operations, diagnostics.emptyOperations);
  const checked = operations.map((entry, position) => checkEntry(problems, entry, position, context)).filter(Boolean);
  checkSource(problems, request, checked, context, options);
  checkNamed(problems, checked, config);
  if (request[config.request.sections.pin] !== undefined) checkPins(problems, request, checked, context);
  if (request[config.request.sections.affected] !== undefined) checkPlaneIds(problems, "request", config.request.sections.affected, request[config.request.sections.affected], { ...context, allowEmpty: true });
  problems.raise();
  return request;
}

export function readRequest({ file, index, config, options }) {
  return validateRequest({ request: readJson(file), file, index, config, options });
}
