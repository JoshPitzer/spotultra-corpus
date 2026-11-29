import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { newContract, refreshContract } from "../contract/build.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { deriveIdentity } from "../identity/derive.mjs";
import { generatedFor } from "./generated.mjs";

export function contractStep({ workspace, plane, id, step, existing, request }) {
  const { config } = workspace;
  const { after, specPath } = step;
  const derivedIdentity = deriveIdentity({ operation: after.operation, pathKey: after.pathKey, method: after.method, specPath, rules: config.identity }) ?? request.identity ?? null;
  const executionIdentity = derivedIdentity?.execution_identity ?? existing?.execution_identity;
  if (!executionIdentity) throw new Error(fill(diagnostics.missingIdentity, { plane: plane.directory, id, file: specPath }));
  const generated = generatedFor(after, step.document.definitions ?? {}, plane, id, executionIdentity, config.contract);
  const original = step.baseDocument ?? workspace.original.get(specPath);
  const prior = findOperation(original, plane.name, id, config.authoring.operationKeys);
  const where = `${plane.directory}/${id}/${config.corpus.contract}`;
  const built = existing && prior
    ? refreshContract({ existing, before: generatedFor(prior, original.definitions ?? {}, plane, id, existing.execution_identity, config.contract), after: generated, store: workspace.enums, rules: config.contract, where })
    : newContract({ generated, store: workspace.enums, rules: config.contract, where });
  return { ...built, contract: built.conflicts.length ? null : { ...built.contract, execution_identity: executionIdentity }, derivedIdentity };
}
