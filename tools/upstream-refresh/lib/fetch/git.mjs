import { messages, format } from "../config/text.mjs";
import { existsSync } from "node:fs";
import path from "node:path";
import { gitState, originOf, sparseSet } from "../cache/git.mjs";
import { runGit } from "../git.mjs";

export { gitState } from "../cache/git.mjs";

function prepareClone(source, directory, timeoutMs) {
  if (!existsSync(path.join(directory, ".git"))) {
    const sparse = source.sparse ? ["--sparse"] : [];
    runGit(["clone", "--quiet", "--filter=blob:none", "--no-checkout", ...sparse, "--", source.repository, directory], { timeoutMs });
    return;
  }
  const origin = originOf(directory, timeoutMs);
  if (origin !== source.repository) {
    throw new Error(format(messages.fetchGit.wrongClone, directory, origin || messages.display.notSet, source.repository));
  }
}

export function fetchGit(source, directory, ref, settings) {
  const timeoutMs = settings.gitTimeoutMs;
  prepareClone(source, directory, timeoutMs);
  const options = { cwd: directory, timeoutMs };
  if (source.sparse) runGit(["sparse-checkout", "set", "--", ...source.sparse], options);
  else if (sparseSet(directory, timeoutMs)) runGit(["sparse-checkout", "disable"], options);
  runGit(["fetch", "--quiet", "--filter=blob:none", "--", "origin", ref], options);
  runGit(["checkout", "--quiet", "--force", "--detach", "FETCH_HEAD"], options);
  return gitState(source, directory, ref, timeoutMs);
}
