import path from "node:path";
import { sourceById } from "../../../upstream-refresh/lib/config.mjs";
import { planeOf } from "../config.mjs";
import { normalizeContract } from "../merge.mjs";
import { nextId } from "../corpus/index-file.mjs";
import { openWorkspace } from "../corpus/workspace.mjs";
import { readJson } from "../files.mjs";
import { isRetired } from "../request/retirement.mjs";
import { generatedFor } from "../operations/generated.mjs";
import { specStep } from "../operations/spec-step.mjs";
import { openSwaggerSource } from "../upstream/cache.mjs";
import { splitCamel } from "../words.mjs";

function labelOf(operationId, flagNames) {
  const action = operationId.split("_").slice(1).join("_") || operationId;
  const flagSuffix = new RegExp(`_\\((${flagNames.join("|")})\\)$`, "i");
  return splitCamel(action.replace(flagSuffix, "").replace(/_/g, "-"), "-").toLowerCase();
}

function commonPrefix(left, right) {
  let length = 0;
  while (length < left.length && length < right.length && left[length] === right[length]) length += 1;
  return length;
}

function suggestSpec(record, matched) {
  const sameFile = matched.filter((operation) => operation.upstream.evidence.file === record.evidence.file);
  const pool = sameFile.length ? sameFile : matched;
  const best = pool.reduce((winner, operation) => {
    const score = commonPrefix(operation.path.toLowerCase(), record.pathKey.toLowerCase());
    return !winner || score > winner.score ? { score, spec: operation.spec.file } : winner;
  }, null);
  return best?.spec ?? null;
}

function contractChanged(workspace, upstream, base, operation, plane) {
  const { config } = workspace;
  const request = { action: config.plan.refresh, plane: plane.directory, id: operation.id, upstream: operation.upstream.evidence };
  const step = specStep({ workspace, upstream, base, request, plane });
  const original = workspace.original.get(step.specPath);
  const left = normalizeContract(generatedFor(step.current, original.definitions ?? {}, plane, operation.id, "", config.contract));
  const right = normalizeContract(generatedFor(step.after, step.document.definitions ?? {}, plane, operation.id, "", config.contract));
  return JSON.stringify(left) !== JSON.stringify(right) || step.current.pathKey !== step.after.pathKey;
}

export function planRequest({ root, cache, baseCache, comparisonFile, sourceId, config }) {
  const comparison = readJson(comparisonFile);
  const source = sourceById(config.refresh, sourceId);
  const plane = planeOf(config, source.plane);
  const upstream = openSwaggerSource(cache, source);
  const base = baseCache ? openSwaggerSource(baseCache, source) : null;
  const workspace = openWorkspace(root, config);
  const matched = comparison.operations.filter((operation) => operation.source === sourceId && operation.upstream?.evidence && !isRetired(workspace.index, `${plane.directory}/${operation.id}`, config.retirement.marker));
  const refresh = matched
    .filter((operation) => config.plan.classes.includes(operation.class) || contractChanged(workspace, upstream, base, operation, plane))
    .map((operation) => ({ action: config.plan.refresh, plane: plane.directory, id: operation.id, operationId: operation.operationId, class: operation.class, upstream: { file: operation.upstream.evidence.file, pointer: operation.upstream.evidence.pointer } }));
  let next = Number(nextId(workspace.index, plane.directory, config.corpus.reservedIds));
  const added = comparison.new
    .filter((record) => record.source === sourceId)
    .map((record) => ({
      action: config.plan.add,
      plane: plane.directory,
      id: String(next++),
      operationId: record.operationId,
      route: `${record.method} ${record.pathKey}`,
      spec: suggestSpec(record, matched),
      label: labelOf(record.operationId, config.authoring.flagParameters),
      upstream: { file: record.evidence.file, pointer: record.evidence.pointer },
    }));
  return {
    document: config.plan.document,
    source: sourceId,
    commit: upstream.state.commit,
    ...(base ? { base: base.state.commit } : {}),
    comparison: path.relative(root, comparisonFile).split(path.sep).join("/"),
    [config.request.sections.operations]: [...refresh.sort((left, right) => Number(left.id) - Number(right.id)), ...added],
  };
}
