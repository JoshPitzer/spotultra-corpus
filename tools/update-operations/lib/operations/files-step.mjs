import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import path from "node:path";
import { permissionFor } from "../../../permissions/derive.mjs";
import { capabilityOf, writeCards } from "../cards/cards.mjs";
import { evidenceBody } from "../cards/evidence.mjs";
import { directoryDocument, directoryMembers, refreshDirectory } from "../directory/derive.mjs";
import { readIfExists } from "../files.mjs";
import { identityDocument } from "../identity/derive.mjs";
import { authoringParts } from "../spec/location.mjs";

function newCapability(step, config) {
  const parts = authoringParts(step.specPath, config.corpus);
  if (!parts) throw new Error(fill(diagnostics.invalidSpecPath, { file: step.specPath, folder: config.corpus.authoring }));
  return `${parts.family}/${parts.action}/${step.after.operation[config.authoring.operationKeys.label]}`;
}

export function writeContractFiles({ workspace, plane, id, contract, flags, written }) {
  const { config } = workspace;
  const folder = workspace.folder(plane.directory, id);
  written.json(path.join(folder, config.corpus.contract), contract);
  const directoryFile = path.join(folder, config.corpus.valueDirectory);
  const existingDirectory = readIfExists(directoryFile);
  const members = existingDirectory ? refreshDirectory(existingDirectory.members, contract, flags, config.valueDirectory) : directoryMembers(contract, flags, config.valueDirectory);
  written.json(directoryFile, directoryDocument({ plane: plane.name, id, members, rules: config.valueDirectory }));
}

export function writeOperationFiles({ workspace, plane, id, step, contract, derivedIdentity, flags, capability: requested, written }) {
  const { config } = workspace;
  const folder = workspace.folder(plane.directory, id);
  writeContractFiles({ workspace, plane, id, contract, flags, written });
  const identityFile = path.join(folder, config.corpus.identity);
  const identity = identityDocument({ plane: plane.name, id, operation: contract.operation, derived: derivedIdentity, existing: readIfExists(identityFile), rules: config.identity });
  identity.delegated_scopes = permissionFor(plane.directory + "/" + id, step.after.operation, contract);
  written.json(identityFile, identity);
  const capability = capabilityOf(folder, config.cards, written) ?? requested ?? newCapability(step, config);
  const evidence = evidenceBody({ specPath: step.specPath, id, plane: plane.name, upstream: step.provenance, rules: config.cards, idKey: config.authoring.operationKeys.id });
  return writeCards({ folder, contract, capability, flags, evidence, cards: config.corpus.cards, rules: config.cards, contractRules: config.contract, written });
}
