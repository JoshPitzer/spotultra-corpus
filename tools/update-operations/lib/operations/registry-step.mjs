import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { setUsage, usageOf } from "../corpus/enum-usage.mjs";
import { setIndexEntry } from "../corpus/index-file.mjs";
import { placeRoute } from "../corpus/routing.mjs";
import { codeUnitCompare } from "../order.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { flagsOfKey } from "../spec/flags.mjs";

function pathKeyOf(workspace, plane, id) {
  const { config } = workspace;
  const entry = workspace.index.ids[plane.directory]?.[id];
  if (!entry) throw new Error(fill(diagnostics.missingRouteEntry, { route: config.corpus.routing, plane: plane.directory, id, index: config.corpus.index }));
  return findOperation(workspace.spec(entry.path), plane.name, id, config.authoring.operationKeys)?.pathKey ?? "";
}

function fixedConditions(contract, condition) {
  return (contract.query_parameters?.members ?? [])
    .filter((member) => member.fixed_value !== undefined)
    .map((member) => ({ location: condition.location, name: member.name, operator: condition.operator, value: member.fixed_value }))
    .sort((left, right) => codeUnitCompare(left.name, right.name));
}

export function registerOperation({ workspace, plane, id, step, contract, flags, request }) {
  const { config } = workspace;
  const planes = config.corpus.planes.map((candidate) => candidate.directory);
  const deprecation = config.deprecation.marker.key;
  const marker = workspace.index.ids[plane.directory]?.[id]?.[deprecation];
  const entry = { path: step.specPath, last_updated: step.provenance.committed, ...(marker === undefined ? {} : { [deprecation]: marker }) };
  workspace.index = setIndexEntry(workspace.index, plane.directory, id, entry, planes);
  const selector = plane.directory === config.corpus.selectorPlane;
  workspace.routing = placeRoute(
    workspace.routing,
    { id, plane: plane.name, method: contract.method, path: contract.path, flags, conditions: selector ? (request.conditions ?? fixedConditions(contract, config.routing.condition)) : undefined },
    { flagValueOrder: config.routing.flagValueOrder, flagNames: config.authoring.flagParameters, selector, flagsOf: (other) => flagsOfKey(pathKeyOf(workspace, plane, other), config.authoring.flagParameters) },
  );
  setUsage(workspace.enums, `${plane.directory}/${id}`, usageOf(contract, config.contract.parameterSections), planes);
}
