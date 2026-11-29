import { checkNames } from "../diagnostics.mjs";
import { findKey } from "../corpus/json-values.mjs";
import { retiredOperations } from "../corpus/retired.mjs";
import { diagnostic } from "./failure.mjs";

export const retiredReferencesCheck = { name: checkNames.retiredReferences, run };

function run(corpus) {
  const { config } = corpus;
  const { value_source: valueSource, reference_keys: keys } = config.retirement;
  const retired = retiredOperations(corpus);
  return corpus.operations
    .filter((operation) => !retired.has(operation.folder))
    .flatMap((operation) => {
      const file = `${operation.folder}/${valueSource}`;
      const document = corpus.json(file);
      if (document === undefined) return [];
      return keys
        .flatMap((key) => findKey(document, key))
        .filter(({ value }) => retired.has(value))
        .map(({ location, value }) => diagnostic("retired_operation_named", file, { location, value }));
    });
}
