import { requiredInputs } from "../addresses.mjs";
import { settings } from "../config.mjs";
import { readMethods } from "../contract.mjs";
import { say } from "../messages.mjs";

export function checkRead(corpus, owner, key, problems) {
  const read = corpus.operations.get(key);
  if (read === undefined) {
    problems.push(say("notLive", { rule: owner, key }));
    return undefined;
  }
  if (!readMethods(corpus).includes(read.contract.method)) problems.push(say("notRead", { rule: owner, key, methods: readMethods(corpus).join(settings.words.or) }));
  return read;
}

export function checkBound(corpus, owner, read, bindings, problems) {
  const bound = new Set(bindings.map((binding) => binding.to));
  const unbound = requiredInputs(corpus, read.contract).filter((input) => !bound.has(input));
  if (unbound.length) problems.push(say("unbound", { rule: owner, key: read.key, inputs: unbound.join(settings.words.list) }));
}
