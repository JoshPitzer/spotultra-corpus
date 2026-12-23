import path from "node:path";
import { check } from "./check.mjs";
import { settings } from "./config.mjs";

function corpusOf(argv) {
  const [option, directory, ...extra] = argv;
  if (option === undefined) return undefined;
  if (option !== settings.cli.corpusOption || directory === undefined || extra.length) throw new Error(settings.cli.usage);
  return path.resolve(directory);
}

try {
  const report = check(corpusOf(process.argv.slice(2)));
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  process.exitCode = report.problems.length ? 1 : 0;
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
}
