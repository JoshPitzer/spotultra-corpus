import { commandWords } from "./commands.mjs";
import { maintained } from "./data.mjs";

const messages = maintained("../../messages.json");
const report = maintained("../../report.json");

export { messages, report };

export function format(template, ...values) {
  return commandWords(template).replace(/\{(\d+)\}/g, (_, index) => String(values[index]));
}
