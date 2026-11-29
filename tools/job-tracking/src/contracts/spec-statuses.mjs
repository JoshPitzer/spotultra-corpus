import { successStatuses } from "../contract.mjs";
import { say } from "../messages.mjs";

export function specStatuses(corpus) {
  const problems = [];
  for (const operation of corpus.operations.values()) {
    if (!operation.found) continue;
    const held = new Set(operation.contract.response.variants.map((variant) => variant.status));
    for (const status of successStatuses(operation.found.operation.responses)) if (!held.has(status)) problems.push(say("specAnswerMissing", { key: operation.key, status }));
  }
  return problems;
}
