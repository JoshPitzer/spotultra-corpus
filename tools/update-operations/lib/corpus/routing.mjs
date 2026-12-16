import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { distinctSelectors, validSelector } from "../../../shared/selectors.mjs";
import { readIfExists } from "../files.mjs";
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { codeUnitCompare, orderKeys } from "../order.mjs";
import { cardFile } from "../cards/cards.mjs";
import { readFrontMatter } from "../cards/front-matter.mjs";
import { flagsOfKey } from "../spec/flags.mjs";

function fixedConditions(contract, condition) {
  return (contract.query_parameters?.members ?? [])
    .filter((member) => member.fixed_value !== undefined)
    .map((member) => ({ location: condition.location, name: member.name, operator: condition.operator, value: member.fixed_value }))
    .sort((left, right) => codeUnitCompare(left.name, right.name));
}

function record(workspace, sink, directory, id, entry) {
  const { config } = workspace;
  const folder = workspace.folder(directory, id);
  const file = path.join(folder, config.corpus.contract);
  const contract = JSON.parse(sink.read(file));
  const key = directory + "/" + id;
  if (!contract || contract.spotultra_id !== id || contract.plane !== config.corpus.planes.find((plane) => plane.directory === directory)?.name) {
    throw new Error(fill(diagnostics.invalidRoute, { key }));
  }
  return { key, directory, id, file, folder, contract, retired: entry[config.retirement.marker.key] !== undefined };
}

function assignSelector(row, selector, config, sink) {
  if (isDeepStrictEqual(row.contract.selector, selector)) return;
  if (row.retired) throw new Error(fill(diagnostics.retiredSelector, { key: row.key }));
  if (selector === undefined) delete row.contract.selector;
  else row.contract.selector = selector;
  sink.json(row.file, orderKeys(row.contract, config.contract.topKeys));
}

function selectors(group, config, sink, requests) {
  if (group[0].directory === config.corpus.selectorPlane) {
    for (const row of group) {
      const supplied = requests.get(row.key)?.conditions;
      const existing = row.contract.selector;
      const selector = supplied !== undefined ? { conditions: supplied } :
        existing === undefined ? { conditions: fixedConditions(row.contract, config.routing.condition) } : existing;
      assignSelector(row, selector, config, sink);
    }
    return;
  }
  if (group.length === 1) return assignSelector(group[0], undefined, config, sink);
  const flags = group.map(({ folder }) => {
    const card = sink.read(cardFile(folder, config.cards.operationCard, config.cards));
    return flagsOfKey(readFrontMatter(card)?.values.path ?? "", config.authoring.flagParameters);
  });
  const flag = config.authoring.flagParameters.find((name) => flags.some((values) => values[name] !== undefined));
  for (const [index, row] of group.entries()) {
    const selector = flag ? { flag, value: flags[index][flag] ?? null }
      : { conditions: fixedConditions(row.contract, config.routing.condition) };
    assignSelector(row, selector, config, sink);
  }
}

const routeOf = (contract) => contract.method + " " + contract.path;

// Group the final staged contracts once, including both sides of a route change.
// Only affected groups may acquire or lose selectors, and nothing is flushed on failure.
export function reconcileSelectors(workspace, sink, operations) {
  const { config } = workspace;
  const requests = new Map(operations.map((row) => [row.plane + "/" + row.id, row]));
  if (!requests.size) return;
  const groups = new Map();
  const touched = new Set();
  for (const [directory, entries] of Object.entries(workspace.index.ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      const row = record(workspace, sink, directory, id, entry);
      const route = routeOf(row.contract);
      if (!groups.has(route)) groups.set(route, []);
      groups.get(route).push(row);
      if (requests.has(row.key)) {
        touched.add(route);
        const original = readIfExists(row.file);
        if (original) touched.add(routeOf(original));
      }
    }
  }
  const problems = [];
  for (const [route, group] of groups) {
    if (!touched.has(route)) continue;
    const { plane, method, path } = group[0].contract;
    if (group.some((row) => row.contract.plane !== plane)) throw new Error(fill(diagnostics.invalidRoute, { key: route }));
    selectors(group, config, sink, requests);
    for (const [index, row] of group.entries()) {
      const conditional = row.directory === config.corpus.selectorPlane;
      if ((conditional && !Array.isArray(row.contract.selector?.conditions)) ||
          (row.contract.selector !== undefined && !validSelector(row.contract, config.authoring.flagParameters))) {
        throw new Error(fill(diagnostics.invalidSelector, { key: row.key }));
      }
      for (const other of group.slice(0, index)) {
        if (!distinctSelectors(other.contract, row.contract, conditional)) {
          problems.push(fill(conditional ? diagnostics.ambiguousConditions : diagnostics.ambiguousRoute, { plane, method, path, options: other.id + " and " + row.id,
            flags: config.authoring.flagParameters.join(" or "), annotation: config.authoring.fixedQueryValues?.annotation }));
        }
      }
    }
  }
  if (problems.length) throw new Error(problems.join("; "));
}
