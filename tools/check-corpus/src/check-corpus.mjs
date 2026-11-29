import { say } from "./diagnostics.mjs";
import { checks } from "./checks/registry.mjs";
import { loadConfig } from "./config.mjs";
import { typeOf } from "./corpus/file-system.mjs";
import { readCorpus } from "./corpus/read-corpus.mjs";
import { buildReport } from "./report/report.mjs";

export function checkCorpus(root, config = loadConfig()) {
  if (typeOf(root) !== "directory") throw new Error(say("directory_missing", { root }));
  const corpus = readCorpus(root, config);
  const results = checks.map((check) => ({ name: check.name, failures: check.run(corpus) }));
  return buildReport(corpus.operations.length, results);
}
