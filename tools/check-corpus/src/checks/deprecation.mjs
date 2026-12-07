import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations } from "../corpus/inventory.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { planeIdOf, retiredOperations } from "../corpus/retired.mjs";
import { markerProblems } from "../../../shared/retirement/marker.mjs";
import { fill } from "../../../shared/template.mjs";
import { failure } from "./failure.mjs";

export const deprecationCheck = { name: checkNames.deprecation, run };

function run(corpus) {
  const { config } = corpus;
  const rules = config.deprecation;
  const file = config.root.index;
  const indexed = indexedOperations(corpus);
  const retired = retiredOperations(corpus);
  const planeId = planeIdOf(config);
  const report = (key, { code, field, message }) => failure(code, file, say("deprecation_problem", { operation: key, marker: rules.key, field: field ? `.${field}` : "", message }));
  return [...indexed]
    .filter(([, operation]) => fieldOf(operation.entry, rules.key) !== undefined)
    .flatMap(([key, operation]) => {
      const code = `${rules.code_prefix}_${rules.excludes}`;
      const exclusive = retired.has(key)
        ? [{ code, field: "", message: fill(rules.messages[code], { retired: rules.excludes }) }]
        : [];
      const problems = markerProblems(operation.entry[rules.key], {
        rules,
        self: key,
        planeId,
        isIndexed: (candidate) => indexed.has(candidate),
        isRetired: (candidate) => retired.has(candidate),
        isDeprecated: (candidate) => fieldOf(indexed.get(candidate)?.entry, rules.key) !== undefined,
      });
      return [...exclusive, ...problems].map((problem) => report(key, problem));
    });
}
