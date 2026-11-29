import { parseArguments } from "./src/arguments.mjs";
import { run } from "./src/commands.mjs";

try {
  const result = run(parseArguments(process.argv.slice(2)));
  process.stdout.write(`${JSON.stringify(result.report, null, 2)}\n`);
  process.exitCode = result.failed ? 1 : 0;
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
}
