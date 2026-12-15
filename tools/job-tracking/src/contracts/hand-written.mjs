import { isDeepStrictEqual } from "node:util";
import { settings } from "../config.mjs";
import { longRunningUpstream, successVariants, vocabulary } from "../contract.mjs";
import { say } from "../messages.mjs";
import { ruledStatus } from "../rules/derive.mjs";
import { checkRead } from "../rules/read.mjs";
import { checkStates } from "../rules/states.mjs";
import { checkBindings } from "./bindings.mjs";

const { forms, compared, route } = settings.reconciliation;
const routeOf = (values) => JSON.stringify(values);

function routes(corpus) {
  return new Map([...corpus.operations.values()].map((operation) => [routeOf([operation.plane, operation.contract.method, operation.contract.path]), operation]));
}

function checkReads(corpus, operation, variant, source, known, problems) {
  const form = source.length === 1 ? forms.single : forms.candidates;
  const reads = form === forms.single ? [variant.lifecycle[form]] : variant.lifecycle[form] ?? [];
  const differs = (index) => problems.push(say("sourceDiffers", { key: operation.key, status: variant.status, source: settings.reconciliationAnnotation, index }));
  if (reads.length !== source.length) differs(reads.length);
  source.forEach((entry, index) => {
    const read = reads[index];
    const target = known.get(routeOf(route.map((name) => entry[name])));
    if (read === undefined || target === undefined || read.plane !== target.plane || read.spotultra_id !== target.id || compared[form].some((name) => !isDeepStrictEqual(read[name], entry[name]))) {
      differs(index);
      return;
    }
    const checked = checkRead(corpus, operation.key, target.key, problems);
    if (checked === undefined) return;
    checkBindings(corpus, operation, variant, read, checked, entry, problems);
    if (read.completion !== undefined) checkStates(corpus, operation.key, checked, read.completion, undefined, problems);
  });
}

export function handWritten(corpus, annotations) {
  const problems = [];
  const known = routes(corpus);
  for (const operation of corpus.operations.values()) {
    for (const variant of successVariants(operation.contract)) {
      if (ruledStatus(annotations, operation.key, variant.status)) continue;
      const { kind } = variant.lifecycle;
      if (variant.lifecycle.read?.recover_uncertain_write !== undefined) problems.push(say("unruledRecovery", { key: operation.key }));
      if (kind === vocabulary(corpus).longRunning && !longRunningUpstream(corpus, operation)) problems.push(say("notFlagged", { key: operation.key, status: variant.status, kind }));
      if (kind !== settings.lifecycle.kind) continue;
      const source = operation.found?.operation.responses?.[String(variant.status)]?.[settings.reconciliationAnnotation];
      if (!Array.isArray(source) || !source.length) {
        problems.push(say("handWritten", { key: operation.key, status: variant.status, kind, source: settings.reconciliationAnnotation }));
        continue;
      }
      checkReads(corpus, operation, variant, source, known, problems);
    }
  }
  return problems;
}
