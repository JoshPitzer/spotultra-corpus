import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

try {
  const { parseArguments } = await import("./src/arguments.mjs");
  const { checkCorpus } = await import("./src/check-corpus.mjs");
  const { formatReport } = await import("./src/report/report.mjs");
  const options = parseArguments(process.argv.slice(2), { corpus: repositoryRoot });
  const report = checkCorpus(options.corpus);
  process.stdout.write(formatReport(report));
  process.exitCode = report.failures === 0 ? 0 : 1;
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
}
