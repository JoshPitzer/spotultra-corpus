import { changesOperation, stepOf } from "../request/steps.mjs";
import path from "node:path";
import { planeOf } from "../config.mjs";
import { openWorkspace } from "../corpus/workspace.mjs";
import { readJson } from "../files.mjs";
import { assertClean } from "../git.mjs";
import { deprecateOperation } from "../operations/deprecate.mjs";
import { learnEnumDefinitions } from "../operations/learn-enums.mjs";
import { pinOperations } from "../operations/pins.mjs";
import { refusals } from "../operations/refusals.mjs";
import { reconcileSelectors } from "../corpus/routing.mjs";
import { retireOperation } from "../operations/retire.mjs";
import { saveWorkspace } from "../operations/save.mjs";
import { updateOperation } from "../operations/update-operation.mjs";
import { isRetired } from "../request/retirement.mjs";
import { readRequest } from "../request/validate.mjs";
import { pruneDefinitions } from "../spec/authoring.mjs";
import { openRequestSources } from "../upstream/sources.mjs";
import { createSink } from "../write/sink.mjs";

function retiredOperations(index, config) {
  return Object.entries(index.ids).flatMap(([plane, entries]) => Object.keys(entries).map((id) => `${plane}/${id}`)).filter((planeId) => isRetired(index, planeId, config.retirement.marker));
}

export function applyRequest({ root, cache, baseCache, requestFile, config }) {
  const index = readJson(path.join(root, config.corpus.index));
  const request = readRequest({ file: requestFile, index, config, options: { cache, baseCache } });
  assertClean(root);
  const { upstream, base } = openRequestSources(request, { cache, baseCache }, config);
  const workspace = openWorkspace(root, config);
  learnEnumDefinitions(workspace, [...new Set(request[config.request.sections.operations].map((operation) => operation.plane))].map((directory) => planeOf(config, directory)));
  const sink = createSink(root);
  const steps = {
    [stepOf(config.request, "deprecate")]: (operation, plane) => deprecateOperation({ workspace, request: operation, plane, written: sink }),
    [stepOf(config.request, "retire")]: (operation, plane) => retireOperation({ workspace, request: operation, plane, written: sink }),
  };
  const results = request[config.request.sections.operations].map((operation) => {
    const plane = planeOf(config, operation.plane);
    const step = steps[config.request.actions[operation.action].step];
    return step ? step(operation, plane) : updateOperation({ workspace, upstream, base, request: operation, plane, written: sink });
  });
  pinOperations(workspace, [...new Set([...(request[config.request.sections.pin] ?? []), ...retiredOperations(workspace.index, config)])]);
  for (const [specPath, document] of workspace.specs) workspace.specs.set(specPath, pruneDefinitions(workspace.original.get(specPath), document));
  const refused = refusals(workspace, request, results);
  if (refused) return { applied: false, ...refused };
  reconcileSelectors(workspace, sink, request[config.request.sections.operations].filter((operation) =>
    changesOperation(config.request.actions[operation.action])));
  saveWorkspace(workspace, sink);
  const files = sink.flush().map((file) => path.relative(root, file).split(path.sep).join("/"));
  return { applied: true, operations: results, files };
}
