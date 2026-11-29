import cli from "./lib/cli.json" with { type: "json" };
import diagnostics from "./lib/diagnostics.json" with { type: "json" };
import { fill } from "./lib/template.mjs";
import { main } from "./lib/cli.mjs";

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.stderr.write(fill(diagnostics.cliFailure, { message: error.message }));
  process.exitCode = cli.exitCodes.failure;
}
