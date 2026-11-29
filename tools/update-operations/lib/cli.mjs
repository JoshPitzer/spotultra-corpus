import cli from "./cli.json" with { type: "json" };
import { serializeJson } from "./files.mjs";
import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";
import path from "node:path";
import { parseArgs } from "node:util";
import { cacheDirectory } from "../../upstream-refresh/lib/locations.mjs";
import { applyRequest } from "./commands/apply.mjs";
import { allocateIds } from "./commands/allocate.mjs";
import { pendingCards } from "./commands/pending.mjs";
import { planRequest } from "./commands/plan.mjs";
import { regenerateContracts } from "./commands/regenerate.mjs";
import { writeRequest } from "./commands/write-request.mjs";
import { loadConfig, repositoryRoot } from "./config.mjs";
import { fullCommit, positiveCount, required } from "./options.mjs";

const corpusOf = (values) => path.resolve(values.corpus ?? repositoryRoot);

const handlers = {
  apply: (v, config) => applyRequest({
    root: corpusOf(v), cache: v.cache && cacheDirectory(v.cache), baseCache: v.baseCache && cacheDirectory(v.baseCache),
    requestFile: path.resolve(required(v, "request")), config,
  }),
  allocate: (v, config) => allocateIds({
    root: corpusOf(v), plane: required(v, "plane"), count: positiveCount(v.count, config.corpus.allocateLimit, config.corpus.defaultAllocation), config,
  }),
  plan: (v, config) => writeRequest(planRequest({
    root: corpusOf(v), cache: cacheDirectory(v.cache), baseCache: v.baseCache && cacheDirectory(v.baseCache),
    comparisonFile: path.resolve(required(v, "comparison")), sourceId: required(v, "source"), config,
  }), v.out, config),
  pending: (v, config) => pendingCards({ root: corpusOf(v), config }),
  regenerate: (v, config) => regenerateContracts({ root: corpusOf(v), since: fullCommit(v, "since", config.request.commit), config }),
};

export async function main(argv) {
  const [name, ...args] = argv;
  const selected = Object.entries(cli.commands).find(([, command]) => command.name === name);
  if (!selected) throw new Error(fill(diagnostics.usage, { commands: Object.values(cli.commands).map((command) => command.name).join("|") }));
  const [handler, command] = selected;
  const options = Object.fromEntries(command.options.map((key) => [cli.options[key], { type: cli.optionType }]));
  const { values } = parseArgs({ args, options, strict: true });
  const inputs = Object.fromEntries(command.options.map((key) => [key, values[cli.options[key]]]));
  const result = await handlers[handler](inputs, loadConfig());
  process.stdout.write(serializeJson(result));
  return result.applied === false || result.pending?.length ? cli.exitCodes.unresolved : cli.exitCodes.success;
}
