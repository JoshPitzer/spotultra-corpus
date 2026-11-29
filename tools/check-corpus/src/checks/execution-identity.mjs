import { checkNames } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile, executionIdentityFile } from "../corpus/layout.mjs";
import { diagnostic, shown } from "./failure.mjs";

export const executionIdentityCheck = { name: checkNames.executionIdentity, run };

function run(corpus) {
  return corpus.operations.flatMap((operation) => {
    const file = executionIdentityFile(corpus.config, operation.folder);
    const document = corpus.json(file);
    const contract = corpus.json(contractFile(corpus.config, operation.folder));
    if (document === undefined || contract === undefined) return [];
    return corpus.config.operation.execution_identity_keys
      .filter((key) => fieldOf(document, key) !== fieldOf(contract, key))
      .map((key) =>
        diagnostic("execution_identity_mismatch", file, { key, value: shown(fieldOf(document, key)), expected: shown(fieldOf(contract, key)) }),
      );
  });
}
