import output from "../output.json" with { type: "json" };
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { authoringParts } from "../spec/location.mjs";
import { checkDeprecation } from "./deprecation.mjs";
import { checkDerivation, checkUpstreamEntry } from "./derivation.mjs";
import { isObject, matches } from "./fields.mjs";
import { checkRetirement } from "./retirement.mjs";
import { stepOf, changesOperation } from "./steps.mjs";

function locationOf(entry, position, section) {
  const named = isObject(entry) && typeof entry.plane === "string" && typeof entry.id === "string";
  const location = fill(output.location, { section, position });
  return named ? fill(output.namedLocation, { location, plane: entry.plane, id: entry.id }) : location;
}

function checkId(problems, where, entry, rule, { index, config }) {
  const existing = index.ids[entry.plane]?.[entry.id] ?? null;
  const name = `${entry.plane}/${entry.id}`;
  if (rule.id === "existing" && !existing) problems.add(where, "id", fill(diagnostics.operationAbsent, { name, index: config.corpus.index, action: entry.action }));
  if (rule.id === "new" && existing) problems.add(where, "id", fill(diagnostics.operationExists, { name, index: config.corpus.index }));
  if (!existing && (config.corpus.reservedIds[entry.plane] ?? []).includes(entry.id)) problems.add(where, "id", fill(diagnostics.reservedId, { name }));
  if (existing?.[config.retirement.marker.key] !== undefined && rule.step !== stepOf(config.request, "retire")) problems.add(where, "id", fill(diagnostics.retiredId, { name, action: entry.action }));
  return existing;
}

function checkSpec(problems, where, entry, existing, { config }) {
  if (entry.spec === undefined) {
    if (!existing) problems.add(where, "spec", fill(diagnostics.specRequired, { index: config.corpus.index }));
    return;
  }
  if (!authoringParts(entry.spec, config.corpus)) problems.add(where, "spec", fill(diagnostics.invalidAuthoringPath, { value: JSON.stringify(entry.spec), folder: config.corpus.authoring }));
  else if (existing && existing.path !== entry.spec) problems.add(where, "spec", fill(diagnostics.changedSpec, { file: entry.spec, existing: existing.path, index: config.corpus.index }));
}

export function checkEntry(problems, entry, position, context) {
  const { config } = context;
  const where = locationOf(entry, position, config.request.sections.operations);
  if (!isObject(entry)) {
    problems.add(where, "", diagnostics.objectRequired);
    return null;
  }
  const { actions } = config.request;
  if (!Object.hasOwn(actions, entry.action)) {
    problems.add(where, "action", fill(diagnostics.unknownAction, { value: JSON.stringify(entry.action), choices: Object.keys(actions).join(", ") }));
    return null;
  }
  const planes = config.corpus.planes.map((plane) => plane.directory);
  const knownPlane = planes.includes(entry.plane);
  const validId = matches(entry.id, config.corpus.numericName);
  if (!knownPlane) problems.add(where, "plane", fill(diagnostics.unknownPlaneValue, { value: JSON.stringify(entry.plane), choices: planes.join(", ") }));
  if (!validId) problems.add(where, "id", fill(diagnostics.invalidId, { value: JSON.stringify(entry.id), pattern: config.corpus.numericName }));
  if (!knownPlane || !validId) return null;
  const rule = actions[entry.action];
  for (const key of rule.requires) if (entry[key] === undefined) problems.add(where, key, fill(diagnostics.requiredForAction, { action: entry.action }));
  const existing = checkId(problems, where, entry, rule, context);
  if (changesOperation(rule)) checkSpec(problems, where, entry, existing, context);
  const checks = {
    [stepOf(config.request, "readUpstream")]: () => checkUpstreamEntry(problems, where, entry, context),
    [stepOf(config.request, "deriveFromSpec")]: () => checkDerivation(problems, where, entry, existing, context),
    [stepOf(config.request, "deprecate")]: () => checkDeprecation(problems, where, entry, context),
    [stepOf(config.request, "retire")]: () => checkRetirement(problems, where, entry, context),
  };
  checks[rule.step]();
  return { entry, rule, where };
}
