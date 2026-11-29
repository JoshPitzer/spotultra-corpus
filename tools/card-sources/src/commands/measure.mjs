import { readOperations } from "../corpus/operations.mjs";
import { specCache } from "../context.mjs";
import { operationPassages } from "../passages/operation.mjs";
import { loadSources } from "../sources/load.mjs";
import { summarize } from "../report.mjs";

export function measure(options, config) {
  const operations = readOperations(options.corpus, config);
  const specAt = specCache(options.corpus, config);
  const sources = loadSources(options, config, [...new Set(operations.map((operation) => operation.spec))].map(specAt));
  const passages = operations.flatMap((operation) => operationPassages(options.corpus, operation, specAt, sources, config));
  return summarize(operations.length, passages, sources, options.detail, config);
}
