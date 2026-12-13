import path from "node:path";
import { cardFile } from "../cards/cards.mjs";
import { changeSection, writeChangeSection } from "../cards/change.mjs";
import { readFrontMatter } from "../cards/front-matter.mjs";
import { differences } from "../differences.mjs";
import { readIfExists } from "../files.mjs";
import { normalizeContract } from "../merge.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { flagsOfKey } from "../spec/flags.mjs";
import { operationClosure } from "../spec/references.mjs";
import { contractStep } from "./contract-step.mjs";
import { writeOperationFiles } from "./files-step.mjs";
import { registerOperation } from "./registry-step.mjs";
import { specStep } from "./spec-step.mjs";

export function cardFlags({ workspace, plane, id, step, contract, written }) {
  const { config } = workspace;
  const fromKey = flagsOfKey(step.after.pathKey, config.authoring.flagParameters);
  if (Object.keys(fromKey).length) return fromKey;
  const card = written.read(cardFile(workspace.folder(plane.directory, id), config.cards.operationCard, config.cards));
  const current = card === null ? {} : flagsOfKey(readFrontMatter(card)?.values.path ?? "", config.authoring.flagParameters);
  const members = new Set((contract.query_parameters?.members ?? []).map((member) => member.name));
  return Object.fromEntries(Object.entries(current).filter(([name]) => members.has(name)));
}

function recordChange({ workspace, plane, id, step, existing, contract, written }) {
  const { config } = workspace;
  const original = workspace.original.get(step.specPath);
  const prior = findOperation(original, plane.name, id, config.authoring.operationKeys);
  if (!existing || !prior || operationClosure(prior.operation, original.definitions ?? {}) === operationClosure(step.after.operation, step.document.definitions ?? {})) return;
  const changed = differences(normalizeContract(existing), normalizeContract(contract), config.contract.elementKeys);
  const file = cardFile(workspace.folder(plane.directory, id), config.cards.evidenceCard, config.cards);
  writeChangeSection({ written, file, section: changeSection({ provenance: step.provenance, differences: changed, rules: config.cards }), rules: config.cards });
}

export function updateOperation({ workspace, upstream, base, request, plane, written }) {
  const { config } = workspace;
  const id = request.id;
  const step = specStep({ workspace, upstream, base, request, plane });
  if (step.conflicts.length) return { id, plane: plane.directory, conflicts: step.conflicts };
  workspace.specs.set(step.specPath, step.document);
  const existing = readIfExists(path.join(workspace.folder(plane.directory, id), config.corpus.contract));
  const built = contractStep({ workspace, plane, id, step, existing, request });
  if (!built.contract) return { id, plane: plane.directory, conflicts: built.conflicts };
  const flags = cardFlags({ workspace, plane, id, step, contract: built.contract, written });
  const cards = writeOperationFiles({ workspace, plane, id, step, contract: built.contract, derivedIdentity: built.derivedIdentity, flags, capability: request.capability, written });
  registerOperation({ workspace, plane, id, step, contract: built.contract, flags, request, written });
  recordChange({ workspace, plane, id, step, existing, contract: built.contract, written });
  return {
    id,
    plane: plane.directory,
    action: config.request.actions[existing ? config.plan.refresh : config.plan.add].outcome,
    spec: step.specPath,
    lostAnnotations: step.lost,
    specNotes: step.notes,
    contractNotes: built.notes,
    changedDefinitions: step.changedDefinitions,
    enumActions: built.enumActions,
    cards,
  };
}
