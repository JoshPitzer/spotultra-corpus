import cli from "../cli.json" with { type: "json" };
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import path from "node:path";
import { capabilityOf, cardFile, writeCards } from "../cards/cards.mjs";
import { planeOf } from "../config.mjs";
import { refreshContract } from "../contract/build.mjs";
import { saveEnums } from "../corpus/enum-files.mjs";
import { setUsage, usageOf } from "../corpus/enum-usage.mjs";
import { reconcileSelectors } from "../corpus/routing.mjs";
import { openWorkspace } from "../corpus/workspace.mjs";
import { readJson } from "../files.mjs";
import { assertClean, isCommit } from "../git.mjs";
import { enumSpill } from "../operations/enum-spill.mjs";
import { writeContractFiles } from "../operations/files-step.mjs";
import { generatorAt, workingGenerator } from "../operations/generator-at.mjs";
import { learnEnumDefinitions } from "../operations/learn-enums.mjs";
import { cardFlags } from "../operations/update-operation.mjs";
import { isRetired } from "../request/retirement.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { createSink } from "../write/sink.mjs";

function liveOperations(workspace) {
  const { config } = workspace;
  return Object.entries(workspace.index.ids).flatMap(([directory, entries]) => Object.entries(entries)
    .filter(([id]) => !isRetired(workspace.index, `${directory}/${id}`, config.retirement.marker))
    .map(([id, entry]) => ({ plane: planeOf(config, directory), id, entry })));
}

function enumSummary(changed, outcomes) {
  const added = [];
  const extended = new Map();
  for (const action of changed.flatMap((result) => result.enumActions)) {
    if (action.action === outcomes.allocated && !added.includes(action.id)) added.push(action.id);
    if (action.action === outcomes.extended) extended.set(action.id, [...new Set([...(extended.get(action.id) ?? []), ...action.added])]);
  }
  return { added, extended: [...extended].map(([id, values]) => ({ id, added: values })) };
}

function writeRefreshed({ workspace, plane, id, found, contract, written }) {
  const { config } = workspace;
  const folder = workspace.folder(plane.directory, id);
  const flags = cardFlags({ workspace, plane, id, step: { after: found }, contract, written });
  writeContractFiles({ workspace, plane, id, contract, flags, written });
  const cards = config.corpus.cards.filter((card) => written.read(cardFile(folder, card, config.cards)) !== null);
  const capability = capabilityOf(folder, config.cards, written);
  writeCards({ folder, contract, capability, flags, evidence: null, cards, rules: config.cards, contractRules: config.contract, written });
  setUsage(workspace.enums, `${plane.directory}/${id}`, usageOf(contract, config.contract.parameterSections), config.corpus.planes.map((candidate) => candidate.directory));
}

export async function regenerateContracts({ root, since, config }) {
  assertClean(root);
  if (!isCommit(root, since)) throw new Error(fill(diagnostics.invalidSince, { option: cli.options.since, since, root }));
  const before = await generatorAt(root, since, config.regenerate);
  const after = await workingGenerator(root, config.regenerate);
  const workspace = openWorkspace(root, config);
  const live = liveOperations(workspace);
  learnEnumDefinitions(workspace, [...new Set(live.map((operation) => operation.plane))]);
  const sink = createSink(root);
  const changed = [];
  const conflicts = [];
  for (const { plane, id, entry } of live) {
    const keys = config.authoring.operationKeys;
    const document = workspace.spec(entry.path);
    const found = findOperation(document, plane.name, id, keys);
    if (!found) throw new Error(fill(diagnostics.missingOperation, { file: entry.path, key: keys.id, id, plane: plane.name }));
    const where = `${plane.directory}/${id}/${config.corpus.contract}`;
    const existing = readJson(path.join(root, where));
    const definitions = document.definitions ?? {};
    const old = before(found, definitions, plane, id, existing.execution_identity);
    const next = after(found, definitions, plane, id, existing.execution_identity);
    if (JSON.stringify(old) === JSON.stringify(next)) continue;
    const built = refreshContract({ existing, before: old, after: next, store: workspace.enums, rules: config.contract, where });
    if (built.conflicts.length) {
      conflicts.push({ operation: `${plane.directory}/${id}`, conflicts: built.conflicts });
      continue;
    }
    if (JSON.stringify(built.contract) === JSON.stringify(existing) && !built.enumActions.length) continue;
    writeRefreshed({ workspace, plane, id, found, contract: built.contract, written: sink });
    changed.push({ id, plane: plane.directory, contractNotes: built.notes, enumActions: built.enumActions });
  }
  const untouchedChanges = enumSpill(workspace, changed, new Set(live.map(({ plane, id }) => `${plane.directory}/${id}`)), new Set());
  if (conflicts.length || untouchedChanges.length) return { applied: false, since, conflicts, untouchedChanges };
  reconcileSelectors(workspace, sink, changed);
  saveEnums(workspace.enums, sink);
  const files = sink.flush().map((file) => path.relative(root, file).split(path.sep).join("/"));
  return { applied: true, since, changed: changed.length, operations: changed.map((result) => ({ operation: `${result.plane}/${result.id}`, contractNotes: result.contractNotes, enumActions: result.enumActions })), enums: enumSummary(changed, config.enums.outcomes), files };
}
