import diagnostics from "../diagnostics.json" with { type: "json" };
import { stepOf } from "../request/steps.mjs";
import { fileAt } from "../git.mjs";
import { fill } from "../template.mjs";
import { utcTimestamp } from "../time.mjs";
import { findOperation, placeOperation } from "../spec/authoring.mjs";
import { importBase } from "../spec/base.mjs";
import { importOperation } from "../spec/import.mjs";

function specFileOf(workspace, request, plane) {
  return request.spec ?? workspace.index.ids[plane.directory][request.id].path;
}

function documentAt(workspace, commit, specPath) {
  const text = fileAt(workspace.root, commit, specPath);
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(fill(diagnostics.invalidHistoricalSpec, { file: specPath, commit, reason: error.message }));
  }
}

function fromSpec(workspace, request, plane, specPath, document) {
  const keys = workspace.config.authoring.operationKeys;
  const current = findOperation(document, plane.name, request.id, keys);
  if (!current) throw new Error(fill(diagnostics.missingOperation, { file: specPath, key: keys.id, id: request.id, plane: plane.name }));
  const baseDocument = request.since ? documentAt(workspace, request.since, specPath) : undefined;
  const provenance = { ...request.provenance, committed: utcTimestamp(request.provenance.committed) };
  return { specPath, current, document, baseDocument, after: current, notes: [], conflicts: [], lost: [], changedDefinitions: [], provenance };
}

function fromUpstream(workspace, upstream, base, request, plane, specPath, document) {
  const rules = workspace.config.authoring;
  const keys = rules.operationKeys;
  const current = findOperation(document, plane.name, request.id, keys);
  const entry = upstream.locate(request.upstream);
  const imported = importOperation({ resolver: upstream.resolver, entry, rules });
  const label = current?.operation[keys.label] ?? request.label;
  if (!label) throw new Error(fill(diagnostics.missingOperationLabel, { file: specPath, key: keys.id, id: request.id, plane: plane.name }));
  const identity = {
    [keys.label]: label,
    [keys.id]: request.id,
    [keys.plane]: plane.name,
    [keys.host]: current?.operation[keys.host] ?? rules.hosts[plane.directory],
  };
  const placed = placeOperation(document, { current, imported, base: importBase({ base, current, rules }), identity, basePath: upstream.basePath(entry), rules });
  const url = fill(upstream.source.location, { commit: upstream.state.commit, file: request.upstream.file });
  return {
    specPath,
    current,
    document: placed.document,
    after: findOperation(placed.document, plane.name, request.id, keys),
    notes: placed.notes,
    conflicts: placed.conflicts,
    lost: placed.lost,
    changedDefinitions: placed.changedDefinitions,
    provenance: { repository: upstream.state.repository, commit: upstream.state.commit, committed: utcTimestamp(upstream.state.committed), file: request.upstream.file, pointer: request.upstream.pointer, url },
  };
}

export function specStep({ workspace, upstream, base, request, plane }) {
  const specPath = specFileOf(workspace, request, plane);
  const document = workspace.spec(specPath);
  const { step } = workspace.config.request.actions[request.action];
  return step === stepOf(workspace.config.request, "deriveFromSpec") ? fromSpec(workspace, request, plane, specPath, document) : fromUpstream(workspace, upstream, base, request, plane, specPath, document);
}
