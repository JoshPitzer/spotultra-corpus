import { hasHeader, takes } from "../addresses.mjs";
import { variantOf, vocabulary } from "../contract.mjs";
import { say } from "../messages.mjs";

export function continued(corpus, rule, producer, problems) {
  const { header, to } = rule.continuation;
  for (const status of rule.statuses) {
    if (!hasHeader(variantOf(producer.contract, status), String(header))) problems.push(say("absentHeader", { rule: rule.id, key: rule.producer, status, header }));
  }
  if (!takes(corpus, producer.contract, to)) problems.push(say("takesNone", { rule: rule.id, key: rule.producer, input: to }));
  return { kind: vocabulary(corpus).terminal, continuation: { header, to } };
}
