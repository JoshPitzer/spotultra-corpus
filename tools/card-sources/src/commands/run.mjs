import { attribute } from "./attribute.mjs";
import { check } from "./check.mjs";
import { measure } from "./measure.mjs";
import { reference } from "./reference.mjs";

export async function run(options, config, fetcher) {
  if (options.command === config.cli.commands.measure) return { report: measure(options, config), failed: false };
  if (options.command === config.cli.commands.attribute) return { report: attribute(options, config), failed: false };
  if (options.command === config.cli.commands.reference) return { report: await reference(options, config, fetcher), failed: false };
  const report = check(options, config);
  return { report, failed: report.failures > 0 };
}
