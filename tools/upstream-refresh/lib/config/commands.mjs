import { maintained } from "./data.mjs";

export const cli = maintained("../../commands.json");

export function commandWords(text) {
  return text.replace(/\{(command|option)\.([\w-]+)\}/g, (_, kind, field) => (kind === "command" ? cli.commands : cli.options)[field].name);
}

export function optionLabel(field) {
  return "--" + cli.options[field].name;
}
