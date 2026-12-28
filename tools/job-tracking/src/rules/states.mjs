import { fill } from "../../../update-operations/lib/template.mjs";
import { returned } from "../addresses.mjs";
import { settings } from "../config.mjs";
import { acceptedStatus, enumValues, variantOf } from "../contract.mjs";
import { say } from "../messages.mjs";

const escaped = new RegExp(settings.escaped, "gu");
const stated = (evidence, value) => new RegExp(fill(settings.statedValue, { value: value.replace(escaped, "\\$&") }), "u").test(evidence ?? "");

function checkSets(corpus, owner, read, completion, undecided, problems) {
  const where = { rule: owner, key: read.key, address: completion.path };
  const ended = completion.ended_values ?? [];
  const all = [completion.pending_values, completion.succeeded_values, completion.failed_values, ended, undecided].flat();
  for (const value of new Set(all.filter((entry, index) => all.indexOf(entry) !== index))) problems.push(say("stateTwice", { ...where, value }));
  if (!completion.succeeded_values.length) problems.push(say("noSuccess", where));
  if (completion.ended_values !== undefined && !ended.length) problems.push(say("noEnded", where));
  if (!completion.pending_values.length && variantOf(read.contract, acceptedStatus(corpus)) === undefined) problems.push(say("noPending", where));
  for (const value of [...completion.succeeded_values, ...completion.failed_values, ...ended]) if (settings.signals.pendingValues.includes(value)) problems.push(say("pendingDecides", { ...where, value }));
  const cancelled = settings.states.cancellationSuccess[owner];
  if (cancelled !== undefined && (completion.succeeded_values.length !== 1 || completion.succeeded_values[0] !== cancelled)) {
    problems.push(say("cancellationOutcome", { ...where, value: cancelled }));
  }
  for (const value of [...completion.succeeded_values, ...completion.pending_values, ...ended]) {
    if (value === cancelled && completion.succeeded_values.includes(value)) continue;
    if (settings.states.failureValues.includes(value)) problems.push(say("failureNotFailed", { ...where, value }));
  }
  return all;
}

export function checkStates(corpus, owner, read, completion, evidence, problems, undecided = []) {
  const named = checkSets(corpus, owner, read, completion, undecided, problems);
  const unclassified = new Set();
  for (const variant of read.contract.response.variants) {
    const declared = returned(variant, completion.path);
    if (declared === undefined) {
      problems.push(say("absent", { rule: owner, key: read.key, status: variant.status, address: completion.path }));
      continue;
    }
    const known = declared.enum_ref === undefined ? undefined : enumValues(corpus, declared.enum_ref);
    for (const value of new Set(named)) {
      if (known !== undefined && !known.includes(value)) problems.push(say("noValue", { rule: owner, key: read.key, address: completion.path, value }));
      if (known === undefined && !stated(evidence, value)) problems.push(say("unstated", { rule: owner, key: read.key, address: completion.path, value }));
    }
    for (const value of known ?? []) if (!named.includes(value)) unclassified.add(value);
  }
  for (const value of unclassified) problems.push(say("unclassified", { rule: owner, key: read.key, address: completion.path, value }));
}
