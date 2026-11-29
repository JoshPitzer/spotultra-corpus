import { readCard } from "../corpus/cards.mjs";
import { readOperations } from "../corpus/operations.mjs";
import { specCache } from "../context.mjs";
import { authorityPassages } from "../passages/authority.mjs";
import { cardPassages } from "../passages/extract.mjs";
import { checks } from "../checks/registry.mjs";

export function check(options, config) {
  const operations = readOperations(options.corpus, config);
  const context = { config, root: options.corpus, specAt: specCache(options.corpus, config) };
  const passages = operations.flatMap((operation) => [
    ...config.cards.map((card) => readCard(options.corpus, operation, card, config.markdown)).filter(Boolean).flatMap((card) => cardPassages(card, config)),
    ...authorityPassages(options.corpus, operation, config),
  ]);
  const results = Object.entries(checks).map(([key, run]) => ({ name: config.checks[key], failures: run(passages, context) }));
  const detail = results.flatMap((result) => result.failures.map((item) => ({ check: result.name, ...item })));
  return {
    operations: operations.length,
    failures: detail.length,
    checks: results.map((result) => ({ name: result.name, failures: result.failures.length })),
    detail,
  };
}
