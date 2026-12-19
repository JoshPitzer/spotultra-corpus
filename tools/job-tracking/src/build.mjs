import path from "node:path";
import { serializeJson } from "../../update-operations/lib/files.mjs";
import { applyAnnotations } from "./annotations.mjs";
import { longRunningPolicies } from "./contracts/long-running.mjs";
import { deriveTracking } from "./rules/derive.mjs";

export function build(corpus, write) {
  const { annotations, problems } = deriveTracking(corpus);
  problems.push(...longRunningPolicies(corpus));
  if (problems.length) return { problems, written: [] };
  const written = applyAnnotations(corpus, annotations);
  for (const spec of written) write(path.join(corpus.root, spec), serializeJson(corpus.specs.get(spec)));
  return { problems: [], written };
}
