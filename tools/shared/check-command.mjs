import path from "node:path";

function corpusOf(argv, { corpusOption, usage }) {
  const [option, directory, ...extra] = argv;
  if (option === undefined) return undefined;
  if (option !== corpusOption || directory === undefined || extra.length) throw new Error(usage);
  return path.resolve(directory);
}

export function runCheck(check, cli) {
  try {
    const report = check(corpusOf(process.argv.slice(2), cli));
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    process.exitCode = report.problems.length ? 1 : 0;
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 2;
  }
}
