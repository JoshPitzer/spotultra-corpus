import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { say, settings } from "./config.mjs";
import { livenessProblems, operationProblems, toolProblems } from "./targets.mjs";

const { corpus } = loadConfig();

function references(value) {
  if (value === null || typeof value !== "object") return [];
  if (Object.hasOwn(value, settings.reference)) return [value[settings.reference]];
  return Object.values(value).flatMap(references);
}

function referenceProblems(where, input, known) {
  return references(input).filter((name) => !known.includes(name)).map((name) => say("referenceUnknown", { where, name }));
}

function patternProblems(where, pattern) {
  if (pattern === undefined) return [];
  try {
    new RegExp(pattern.source, pattern.flags);
    return [];
  } catch (error) {
    return [say("patternInvalid", { where, pattern: pattern.source, reason: error.message })];
  }
}

function targetProblems(root, where, { tool, operation, input }) {
  if ((tool === undefined) === (operation === undefined)) return [say("targetUnclear", { where })];
  return tool === undefined ? operationProblems(root, where, operation, input) : toolProblems(root, where, tool, input);
}

function remedyProblems(root, where, { text, operation, reason }) {
  const complete = typeof text?.flags === "string" && [text.source, reason].every((value) => typeof value === "string" && value.length > 0);
  return [...(complete ? patternProblems(where, text) : [say("remedyInvalid", { where })]), ...livenessProblems(root, where, operation)];
}

function resultProblems(where, { result, row_limit: rowLimit }) {
  const format = result?.format;
  const limited = rowLimit === undefined || Number.isSafeInteger(rowLimit) && rowLimit > 0 ? [] : [say("rowLimitInvalid", { where })];
  if (!Object.hasOwn(settings.formats, format)) return [...limited, say("formatUnknown", { where, format })];
  return [...limited, ...settings.formats[format].filter((member) => result[member] === undefined).map((member) => say("resultIncomplete", { where, format, member }))];
}

function lastRouteProblems(name, routes) {
  return routes.length > 0 && routes.at(-1).when === undefined ? [] : [say("lastRouteConditional", { where: name })];
}

function languageProblems(root, name, { lookup, routes }) {
  const { requestFields } = settings;
  const known = [...requestFields, ...Object.keys(lookup?.returns ?? {})];
  const looked = `${name}.lookup`;
  return [
    ...(lookup === undefined ? [] : [...operationProblems(root, looked, lookup.operation, lookup.input), ...referenceProblems(looked, lookup.input, requestFields)]),
    ...routes.flatMap((route, position) => {
      const where = `${name}.routes[${position}]`;
      return [...patternProblems(where, route.when), ...targetProblems(root, where, route), ...referenceProblems(where, route.input, known), ...resultProblems(where, route), ...(route.remedies ?? []).flatMap((remedy, at) => remedyProblems(root, `${where}.remedies[${at}]`, remedy))];
    }),
    ...lastRouteProblems(name, routes),
  ];
}

export function check(root = repositoryRoot) {
  const languages = Object.entries(readJson(path.join(root, corpus.queryLanguages)).languages);
  return {
    languages: languages.length,
    routes: languages.reduce((total, [, { routes }]) => total + routes.length, 0),
    problems: languages.flatMap(([name, language]) => languageProblems(root, name, language)),
  };
}
