import { isDeepStrictEqual } from "node:util";
import { settings } from "../config.mjs";
import { acceptedStatus, isRead, longRunningUpstream, variantOf } from "../contract.mjs";
import { say } from "../messages.mjs";
import { continued } from "./continuation.mjs";
import { followed, itself } from "./follow.mjs";
import { checkKeys, explained } from "./shape.mjs";

function holder(problems) {
  const annotations = new Map();
  const set = (key, status, lifecycle, rule) => {
    const held = annotations.get(key) ?? { lifecycles: {}, rules: {} };
    if (held.lifecycles[status] !== undefined && !isDeepStrictEqual(held.lifecycles[status], lifecycle)) problems.push(say("twoWays", { rule, key, status, other: held.rules[status] }));
    held.lifecycles[status] = lifecycle;
    held.rules[status] = rule;
    annotations.set(key, held);
  };
  return { annotations, set };
}

function producerOf(corpus, rule, problems) {
  checkKeys(rule.id, rule, settings.ruleKeys, problems);
  if (!explained(rule.reason) || !explained(rule.evidence)) problems.push(say("ruleReason", { id: rule.id }));
  const producer = corpus.operations.get(rule.producer);
  if (producer === undefined) {
    problems.push(say("notLive", { rule: rule.id, key: rule.producer }));
    return undefined;
  }
  if (!Array.isArray(rule.statuses) || rule.statuses.length === 0 || (rule.read === undefined) === (rule.continuation === undefined)) {
    problems.push(say("ruleShape", { id: rule.id }));
    return undefined;
  }
  if (rule.recover_uncertain_write !== undefined && (rule.recover_uncertain_write !== true ||
      rule.statuses.length !== 1 || rule.statuses[0] !== acceptedStatus(corpus) || isRead(corpus, producer.contract) ||
      rule.location !== true || !rule.read || rule.initial !== undefined || rule.match !== undefined || rule.result != null)) {
    problems.push(say("invalidRecovery", { rule: rule.id }));
    return undefined;
  }
  if (rule.poll_delay_seconds !== undefined && (!rule.read || !Number.isSafeInteger(rule.poll_delay_seconds) || rule.poll_delay_seconds < 1)) {
    problems.push(say("invalidPollDelay", { rule: rule.id }));
    return undefined;
  }
  const absent = rule.statuses.filter((status) => variantOf(producer.contract, status) === undefined);
  for (const status of absent) problems.push(say("absentStatus", { rule: rule.id, key: rule.producer, status }));
  if (absent.length) return undefined;
  if (longRunningUpstream(corpus, producer)) problems.push(say("longRunning", { rule: rule.id, key: rule.producer }));
  return producer;
}

export function deriveTracking(corpus) {
  const problems = [];
  const { annotations, set } = holder(problems);
  for (const rule of corpus.rulings.rules ?? []) {
    const producer = producerOf(corpus, rule, problems);
    if (producer === undefined) continue;
    if (rule.continuation !== undefined) {
      const lifecycle = continued(corpus, rule, producer, problems);
      for (const status of rule.statuses) set(rule.producer, status, lifecycle, rule.id);
      continue;
    }
    const follow = followed(corpus, rule, producer, problems);
    if (follow === undefined) continue;
    for (const status of rule.statuses) set(rule.producer, status, follow.lifecycle, rule.id);
    if (variantOf(follow.read.contract, acceptedStatus(corpus)) !== undefined) set(rule.read, acceptedStatus(corpus), itself(corpus, follow.read, rule), rule.id);
  }
  return { annotations, problems };
}

export const ruledStatus = (annotations, key, status) => annotations.get(key)?.lifecycles[status] !== undefined;
