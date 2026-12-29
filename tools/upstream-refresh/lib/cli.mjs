import { cli, commandWords } from "./config/commands.mjs";
import { messages, format } from "./config/text.mjs";
import { parseArgs } from "node:util";
import { baselineCommand } from "./commands/baseline.mjs";
import { compareCommand } from "./commands/compare.mjs";
import { fetchCommand } from "./commands/fetch.mjs";
import { loadConfig } from "./config.mjs";

const usage = commandWords(cli.usage);
const options = Object.fromEntries(Object.values(cli.options).map(({ name, ...definition }) => [name, definition]));
const fields = new Map(Object.entries(cli.options).map(([field, option]) => [option.name, field]));
const commands = new Map(Object.entries(cli.commands).map(([action, command]) => [command.name, { ...command, action }]));
const handlers = { fetch: fetchCommand, compare: compareCommand, baseline: baselineCommand };

export function parseCommandLine(argv) {
  const { values: supplied, positionals } = parseArgs({ args: argv, options, allowPositionals: true, strict: true });
  const values = Object.fromEntries(Object.entries(supplied).map(([name, value]) => [fields.get(name), value]));
  if (values.help || !positionals.length) return { help: true };
  const [name] = positionals;
  const command = commands.get(name);
  if (!command || positionals.length !== 1) throw new Error(format(messages.cli.unknownCommand, positionals.join(" "), usage));
  const unexpected = Object.keys(values).filter((option) => !command.allowed.includes(option));
  if (unexpected.length) throw new Error(format(messages.cli.unexpectedOptions, name, unexpected.map((field) => cli.options[field].name).join(", --"), usage));
  const missing = command.required.filter((option) => !values[option]);
  if (missing.length) throw new Error(format(messages.cli.missingOptions, name, missing.map((field) => cli.options[field].name).join(messages.cli.missingOptionSeparator), usage));
  return { name: command.action, values };
}

export async function main(argv, write = (text) => process.stdout.write(text)) {
  const parsed = parseCommandLine(argv);
  if (parsed.help) {
    write(`${usage}\n`);
    return;
  }
  await handlers[parsed.name](parsed.values, loadConfig(), write);
}
