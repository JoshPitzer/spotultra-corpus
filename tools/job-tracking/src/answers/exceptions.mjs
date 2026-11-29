import { isDeepStrictEqual } from "node:util";
import { settings } from "../config.mjs";
import { say } from "../messages.mjs";
import { checkKeys, explained } from "../rules/shape.mjs";
import { describe, unsettled } from "./unsettled.mjs";

const listed = (addresses) => (addresses.length ? addresses.join(settings.words.list) : settings.words.nothing);

function checkException(exception, problems) {
  checkKeys(exception.id, exception, settings.exceptionKeys, problems);
  if (!settings.dispositions.includes(exception.disposition)) problems.push(say("unknownDisposition", { id: exception.id, disposition: exception.disposition }));
  if (!explained(exception.reason)) problems.push(say("exceptionReason", { id: exception.id }));
  const answers = Array.isArray(exception.answers) ? exception.answers : [];
  if (!answers.length) problems.push(say("unusedException", { id: exception.id }));
  for (const answer of answers) checkKeys(exception.id, answer, settings.answerKeys, problems);
  return answers;
}

function settle(exception, answer, open, problems, review, unresolved) {
  const where = { id: exception.id, key: answer.operation, status: answer.status, disposition: exception.disposition };
  const held = open.get(answer.operation)?.get(answer.status);
  if (held === undefined) {
    problems.push(say("nothingToSettle", where));
    return;
  }
  open.get(answer.operation).delete(answer.status);
  const kinds = settings.dispositionKinds[exception.disposition];
  if (kinds !== undefined && !kinds.includes(held.kind)) problems.push(say("dispositionKind", { ...where, kind: held.kind }));
  if (settings.unresolvedDispositions.includes(exception.disposition)) unresolved.push(say("unresolved", where));
  const reviewed = [...(answer.signals ?? [])].sort();
  if (isDeepStrictEqual(held.addresses, reviewed)) return;
  review.push(say("reviewedOtherwise", { ...where, now: listed(held.addresses), reviewed: listed(reviewed) }));
}

export function coverage(corpus, annotations) {
  const problems = [];
  const review = [];
  const unresolved = [];
  const open = unsettled(corpus, annotations);
  for (const exception of corpus.rulings.exceptions ?? []) {
    for (const answer of checkException(exception, problems)) settle(exception, answer, open, problems, review, unresolved);
  }
  for (const answers of open.values()) for (const answer of answers.values()) review.push(describe(answer));
  return { problems, review, unresolved };
}
