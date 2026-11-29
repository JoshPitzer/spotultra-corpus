import { settings } from "../config.mjs";
import { acceptedStatus, isRead, successVariants, vocabulary } from "../contract.mjs";
import { say } from "../messages.mjs";
import { ruledStatus } from "../rules/derive.mjs";
import { addressesOf, handles, signals } from "./signals.mjs";

const settledKinds = (corpus) => [settings.lifecycle.kind, vocabulary(corpus).longRunning];

function answerOf(corpus, operation, variant) {
  const found = signals(corpus, variant);
  if (!found.length || (isRead(corpus, operation.contract) && variant.status !== acceptedStatus(corpus))) return undefined;
  const possible = handles(operation, variant);
  return { key: operation.key, status: variant.status, kind: variant.lifecycle.kind, found, possible, addresses: addressesOf([...found, ...possible]) };
}

export function unsettled(corpus, annotations) {
  const open = new Map();
  for (const operation of corpus.operations.values()) {
    for (const variant of successVariants(operation.contract)) {
      if (ruledStatus(annotations, operation.key, variant.status) || settledKinds(corpus).includes(variant.lifecycle.kind)) continue;
      const answer = answerOf(corpus, operation, variant);
      if (answer === undefined) continue;
      if (!open.has(operation.key)) open.set(operation.key, new Map());
      open.get(operation.key).set(variant.status, answer);
    }
  }
  return open;
}

export function describe(answer) {
  const handlesText = answer.possible.length ? say("handles", { handles: answer.possible.map((entry) => entry.text).join(settings.words.list) }) : "";
  return say("unsettled", { key: answer.key, status: answer.status, kind: answer.kind, signals: answer.found.map((entry) => entry.text).join(settings.words.signals), handles: handlesText });
}
