import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations } from "../corpus/inventory.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile, planeByName } from "../corpus/layout.mjs";
import { routingEntries } from "../corpus/routing-entries.mjs";
import { diagnostic } from "./failure.mjs";

export const routingCheck = { name: checkNames.routing, run };

const routedIds = (keys, entry) => [
  ...(fieldOf(entry, keys.id) === undefined ? [] : [fieldOf(entry, keys.id)]),
  ...keys.option_lists.flatMap((list) => {
    const options = fieldOf(entry, list);
    return Array.isArray(options) ? options.map((option) => fieldOf(option, keys.id)) : [];
  }),
];

function run(corpus) {
  const file = corpus.config.root.routing;
  if (corpus.json(file) === undefined) return [];
  const entries = routingEntries(corpus);
  if (!Array.isArray(entries)) return [diagnostic("routing_malformed", file, { entries: corpus.config.root.routing_keys.entries })];
  const state = { operations: indexedOperations(corpus), routes: new Set(), reached: new Map() };
  const failures = entries.flatMap((entry, position) => entryFailures(corpus, state, entry, position, file));
  const unreachable = [...state.operations.keys()]
    .filter((key) => !state.reached.has(key))
    .map((key) => diagnostic("routing_operation_unreachable", file, { key }));
  return [...failures, ...unreachable];
}

function entryFailures(corpus, state, entry, position, file) {
  const keys = corpus.config.root.routing_keys;
  const plane = planeByName(corpus.config, fieldOf(entry, keys.plane));
  const method = fieldOf(entry, keys.method);
  const path = fieldOf(entry, keys.path);
  const ids = routedIds(keys, entry);
  const label = say("routing_position", { position, method, path });
  if (plane === undefined || typeof method !== "string" || typeof path !== "string" || ids.length === 0) {
    return [diagnostic("routing_entry_malformed", file, { label })];
  }
  const route = `${method} ${path}`;
  const duplicate = state.routes.has(route) ? [diagnostic("routing_route_duplicate", file, { label })] : [];
  state.routes.add(route);
  return [...duplicate, ...ids.flatMap((id) => idFailures(corpus, state, { plane, method, path, position, label, id }, file))];
}

function idFailures(corpus, state, { plane, method, path, position, label, id }, file) {
  const key = `${plane.directory}/${id}`;
  if (typeof id !== "string" || !state.operations.has(key)) {
    return [diagnostic("routing_operation_unknown", file, { label, key })];
  }
  const first = state.reached.get(key);
  if (first === undefined) state.reached.set(key, position);
  const repeated = first === undefined
    ? []
    : [diagnostic("routing_operation_repeated", file, { label, key, first })];
  const contract = corpus.json(contractFile(corpus.config, key));
  const keys = corpus.config.operation.contract_keys;
  const differs = contract !== undefined && (fieldOf(contract, keys.method) !== method || fieldOf(contract, keys.path) !== path);
  const mismatch = differs
    ? [diagnostic("routing_route_mismatch", file, { label, key, method: fieldOf(contract, keys.method), path: fieldOf(contract, keys.path) })]
    : [];
  return [...repeated, ...mismatch];
}
