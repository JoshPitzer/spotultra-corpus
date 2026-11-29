import cli from "./cli.json" with { type: "json" };
import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";

const countPattern = new RegExp(cli.countPattern);

export function required(values, name) {
  if (values[name] === undefined) throw new Error(fill(diagnostics.requiredOption, { name: cli.options[name] }));
  return values[name];
}

export function fullCommit(values, name, pattern) {
  const value = required(values, name);
  if (!new RegExp(pattern).test(value)) throw new Error(fill(diagnostics.invalidCommitOption, { name: cli.options[name], value: JSON.stringify(value) }));
  return value;
}

export function positiveCount(value, limit, defaultCount) {
  const effective = value === undefined ? defaultCount : value;
  const scalar = typeof effective === "string" || typeof effective === "number";
  const count = scalar ? Number(effective) : NaN;
  if (!Number.isSafeInteger(count) || count < 1 || count > limit || !countPattern.test(String(effective))) {
    throw new Error(fill(diagnostics.invalidCount, { name: cli.options.count, limit, value: JSON.stringify(effective) }));
  }
  return count;
}
