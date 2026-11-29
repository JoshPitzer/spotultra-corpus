import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations } from "../corpus/inventory.mjs";
import { planeIdOf, retiredOperations } from "../corpus/retired.mjs";
import { markerProblems } from "../../../shared/retirement/marker.mjs";
import { failure } from "./failure.mjs";

export const retirementCheck = { name: checkNames.retirement, run };

function run(corpus) {
  const { config } = corpus;
  const file = config.root.index;
  const indexed = indexedOperations(corpus);
  const retired = retiredOperations(corpus);
  const planeId = planeIdOf(config);
  return [...retired].flatMap(([key, operation]) =>
    markerProblems(operation.marker, {
      rules: config.retirement,
      self: key,
      planeId,
      isIndexed: (candidate) => indexed.has(candidate),
      isRetired: (candidate) => retired.has(candidate),
    }).map(({ code, field, message }) => failure(code, file, say("retirement_problem", { operation: key, marker: config.retirement.key, field: field ? `.${field}` : "", message }))),
  );
}
