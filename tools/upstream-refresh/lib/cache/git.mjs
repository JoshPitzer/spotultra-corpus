import { messages, format } from "../config/text.mjs";
import { display, sourceKinds } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";
import { gitValue, runGit } from "../git.mjs";

export function gitState(source, directory, ref, timeoutMs) {
  const options = { cwd: directory, timeoutMs, offline: true };
  return {
    kind: sourceKinds.git,
    repository: source.repository,
    ref,
    commit: gitValue(["rev-parse", "HEAD"], options),
    committed: gitValue(["log", "-1", "--format=%cI"], options),
  };
}

export function originOf(directory, timeoutMs) {
  return gitValue(["config", "--get", "remote.origin.url"], { cwd: directory, timeoutMs, offline: true });
}

export function sparseSet(directory, timeoutMs) {
  const options = { cwd: directory, timeoutMs, offline: true };
  const enabled = runGit(["config", "--bool", "--default", "false", "--get", "core.sparseCheckout"], options).trim() === "true";
  if (!enabled) return null;
  return gitValue(["sparse-checkout", "list"], options).split("\n").filter(Boolean).sort(byCodeUnit);
}

function workingTreeChanges(directory, timeoutMs) {
  const output = runGit(["status", "--porcelain=v1", "-z", "--untracked-files=all", "--ignored=traditional"], { cwd: directory, timeoutMs, offline: true });
  return output.split("\0").filter(Boolean);
}

export function checkoutProblems(source, directory, timeoutMs) {
  const problems = [];
  const origin = originOf(directory, timeoutMs);
  if (origin !== source.repository) problems.push(format(messages.cacheGit.origin, origin || messages.display.notSet, source.repository));
  const expected = source.sparse ? [...source.sparse].sort(byCodeUnit) : null;
  const actual = sparseSet(directory, timeoutMs);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    problems.push(format(messages.cacheGit.sparse, actual ? actual.join(", ") : messages.display.off, expected ? expected.join(", ") : messages.display.fullCheckout));
  }
  const changes = workingTreeChanges(directory, timeoutMs);
  if (changes.length) problems.push(format(messages.cacheGit.dirty, changes.length, changes.slice(0, display.cachePaths).join("; ")));
  return problems;
}
