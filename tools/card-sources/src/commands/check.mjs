import { readOperations } from "../corpus/operations.mjs";
import { specCache } from "../context.mjs";
import { collectPassages } from "../passages/operation.mjs";
import { checks } from "../checks/registry.mjs";

export function check(options, config) {
  const operations = readOperations(options.corpus, config);
  const context = { config, root: options.corpus, specAt: specCache(options.corpus, config) };
  const passages = operations.flatMap((operation) => collectPassages(options.corpus, operation, config));
  const results = Object.entries(checks).map(([key, run]) => ({ name: config.checks[key], failures: run(passages, context) }));
  const detail = results.flatMap((result) => result.failures.map((item) => ({ check: result.name, ...item })));
  return {
    operations: operations.length,
    failures: detail.length,
    checks: results.map((result) => ({ name: result.name, failures: result.failures.length })),
    detail,
  };
}
