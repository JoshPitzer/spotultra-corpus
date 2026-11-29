import { returns, scopeAddress, scopeNames, takes } from "../addresses.mjs";
import { settings } from "../config.mjs";
import { say } from "../messages.mjs";
import { checkBound } from "../rules/read.mjs";

const { placeholder, pathSeparator, paths } = settings.reconciliation;
const named = new RegExp(placeholder, "u");
const nameOf = (segment) => named.exec(segment)?.[1];
const scopePrefix = scopeAddress("");
const scopeName = (address) => (address.startsWith(scopePrefix) ? address.slice(scopePrefix.length) : undefined);

function locationPairs(entry) {
  const given = String(entry[paths.location] ?? "").split(pathSeparator);
  const read = String(entry[paths.read] ?? "").split(pathSeparator);
  const pairs = new Map();
  read.forEach((segment, index) => {
    const input = nameOf(segment);
    const from = nameOf(given[index] ?? "");
    if (input !== undefined && from !== undefined) pairs.set(input, from);
  });
  return pairs;
}

export function checkBindings(corpus, producer, variant, read, reader, entry, problems) {
  const key = producer.key;
  const pairs = read.target === undefined ? new Map() : locationPairs(entry);
  for (const binding of read.bindings ?? []) {
    const located = read.target !== undefined && binding.from.startsWith(settings.addresses.location);
    if (!located && !takes(corpus, producer.contract, binding.from) && !returns(variant, binding.from)) problems.push(say("bindingSource", { key, status: variant.status, address: binding.from }));
    if (!takes(corpus, reader.contract, binding.to)) problems.push(say("takesNone", { rule: key, key: reader.key, input: binding.to }));
    const expected = pairs.get(scopeName(binding.to));
    const from = scopeName(binding.from);
    if (expected === undefined || from === undefined || expected === from) continue;
    problems.push(say("bindingMisplaced", { key, status: variant.status, to: binding.to, from: binding.from, expected: scopeAddress(expected) }));
  }
  const own = new Set(scopeNames(corpus, producer.contract));
  const fromLocation = [...pairs].filter(([, from]) => !own.has(from)).map(([input]) => ({ to: scopeAddress(input) }));
  checkBound(corpus, key, reader, [...(read.bindings ?? []), ...fromLocation], problems);
}
