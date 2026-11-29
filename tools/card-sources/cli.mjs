import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArguments } from "./src/arguments.mjs";
import { loadConfig } from "./src/config.mjs";
import { run } from "./src/commands/run.mjs";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

try {
  const config = loadConfig();
  const options = parseArguments(process.argv.slice(2), { corpus: repositoryRoot }, config);
  const result = await run(options, config, fetch);
  process.stdout.write(`${JSON.stringify(result.report, null, 2)}\n`);
  process.exitCode = result.failed ? 1 : 0;
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
}
