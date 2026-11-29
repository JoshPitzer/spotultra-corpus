import path from "node:path";
import { definitionPairs } from "../contract/finish.mjs";
import { learnDefinitions } from "../corpus/enums.mjs";
import { readJson } from "../files.mjs";
import { findOperation } from "../spec/authoring.mjs";
import { generatedFor } from "./generated.mjs";

export function learnEnumDefinitions(workspace, planes) {
  const { config } = workspace;
  const pairs = [];
  for (const plane of planes) {
    for (const [id, entry] of Object.entries(workspace.index.ids[plane.directory] ?? {})) {
      const document = workspace.spec(entry.path);
      const found = findOperation(document, plane.name, id, config.authoring.operationKeys);
      if (!found) continue;
      const contract = readJson(path.join(workspace.folder(plane.directory, id), config.corpus.contract));
      pairs.push(...definitionPairs(contract, generatedFor(found, document.definitions ?? {}, plane, id, contract.execution_identity, config.contract), config.contract.parameterSections));
    }
  }
  learnDefinitions(workspace.enums, pairs);
}
