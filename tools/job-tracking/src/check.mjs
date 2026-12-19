import { isDeepStrictEqual } from "node:util";
import { annotationsOf } from "./annotations.mjs";
import { settings } from "./config.mjs";
import { coverage } from "./answers/exceptions.mjs";
import { variantOf } from "./contract.mjs";
import { handWritten } from "./contracts/hand-written.mjs";
import { longRunningPolicies } from "./contracts/long-running.mjs";
import { specStatuses } from "./contracts/spec-statuses.mjs";
import { say } from "./messages.mjs";
import { deriveTracking } from "./rules/derive.mjs";

function inStep(corpus, annotations) {
  const problems = [];
  const annotation = corpus.config.contract.trackingAnnotation;
  const written = annotationsOf(corpus);
  for (const [key, { lifecycles, rules }] of annotations) {
    if (!isDeepStrictEqual(written.get(key), lifecycles)) problems.push(say("annotationDiffers", { rule: [...new Set(Object.values(rules))].join(settings.words.list), key, annotation }));
    for (const [status, lifecycle] of Object.entries(lifecycles)) {
      const contracted = variantOf(corpus.operations.get(key).contract, Number(status))?.lifecycle;
      if (!isDeepStrictEqual(contracted, lifecycle)) problems.push(say("contractDiffers", { rule: rules[status], key, status, annotation }));
    }
  }
  for (const key of written.keys()) if (!annotations.has(key)) problems.push(say("annotationWithoutRule", { key, annotation }));
  return problems;
}

export function check(corpus) {
  const { annotations, problems } = deriveTracking(corpus);
  const covered = coverage(corpus, annotations);
  return {
    problems: [...problems, ...inStep(corpus, annotations), ...specStatuses(corpus), ...longRunningPolicies(corpus), ...handWritten(corpus, annotations), ...covered.problems],
    review: covered.review,
    unresolved: covered.unresolved,
    tracked: [...annotations.keys()].sort(),
  };
}
