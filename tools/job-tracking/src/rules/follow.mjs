import { hasHeader, returns, scopeAddress, scopeNames, takes } from "../addresses.mjs";
import { settings } from "../config.mjs";
import { reference, variantOf } from "../contract.mjs";
import { say } from "../messages.mjs";
import { checkBound, checkRead } from "./read.mjs";
import { checkStates } from "./states.mjs";

function scopeBindings(corpus, from, to, handle) {
  const names = new Set(scopeNames(corpus, from.contract));
  return scopeNames(corpus, to.contract).flatMap((name) => {
    const address = scopeAddress(name);
    if (handle?.to === address) return [{ from: handle.from, to: address }];
    return names.has(name) ? [{ from: address, to: address }] : [];
  });
}

function checkAnswers(rule, producer, problems) {
  for (const status of rule.statuses) {
    const variant = variantOf(producer.contract, status);
    for (const address of [rule.handle?.from, rule.initial, rule.match?.from].filter((entry) => entry !== undefined)) {
      if (!returns(variant, address)) problems.push(say("absent", { rule: rule.id, key: rule.producer, status, address }));
    }
    if (rule.location === true && !hasHeader(variant, settings.target.header)) problems.push(say("absent", { rule: rule.id, key: rule.producer, status, address: settings.target.header }));
  }
}

function resultOf(corpus, rule, read, problems) {
  if (rule.result === null || rule.result === undefined) return {};
  const result = checkRead(corpus, rule.id, rule.result, problems);
  if (result === undefined) return {};
  const bindings = scopeBindings(corpus, read, result);
  checkBound(corpus, rule.id, result, bindings, problems);
  return { result: { ...reference(result), bindings } };
}

export function followed(corpus, rule, producer, problems) {
  const read = checkRead(corpus, rule.id, rule.read, problems);
  if (read === undefined) return undefined;
  checkStates(corpus, rule.id, read, rule.completion, rule.evidence, problems, rule.undecided ?? []);
  checkAnswers(rule, producer, problems);
  for (const variant of rule.match === undefined ? [] : read.contract.response.variants) {
    if (!returns(variant, rule.match.to)) problems.push(say("absent", { rule: rule.id, key: read.key, status: variant.status, address: rule.match.to }));
  }
  if (rule.handle !== undefined && !takes(corpus, read.contract, rule.handle.to)) problems.push(say("takesNone", { rule: rule.id, key: read.key, input: rule.handle.to }));
  const bindings = scopeBindings(corpus, producer, read, rule.handle);
  checkBound(corpus, rule.id, read, bindings, problems);
  const body = {
    ...reference(read),
    ...(rule.location === true ? { target: { ...settings.target } } : {}),
    bindings,
    completion: rule.completion,
    ...(rule.initial === undefined ? {} : { initial: rule.initial }),
    ...(rule.match === undefined ? {} : { match: rule.match }),
    ...resultOf(corpus, rule, read, problems),
  };
  return { read, lifecycle: { kind: settings.lifecycle.kind, read: body } };
}

export function itself(corpus, read, completion) {
  const bindings = scopeNames(corpus, read.contract).map((name) => ({ from: scopeAddress(name), to: scopeAddress(name) }));
  return { kind: settings.lifecycle.kind, read: { ...reference(read), bindings, completion } };
}
