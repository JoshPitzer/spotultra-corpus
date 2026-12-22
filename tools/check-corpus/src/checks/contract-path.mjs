import { checkNames, say } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { failure, shown } from "./failure.mjs";

export const contractPathCheck = { name: checkNames.contractPath, run };

const sameList = (left, right) => left.length === right.length && left.every((item, position) => item === right[position]);

function run(corpus) {
  const { contract_keys: keys, template_placeholder: placeholder, templates } = corpus.config.operation;
  const pattern = new RegExp(placeholder, "g");
  return corpus.operations.flatMap((operation) => {
    const file = contractFile(corpus.config, operation.folder);
    const contract = corpus.json(file);
    if (contract === undefined) return [];
    return templates.flatMap(({ key, parameters: section, code }) => {
      const template = fieldOf(contract, keys[key]);
      const placeholders = typeof template === "string" ? [...template.matchAll(pattern)].map((match) => match[1]) : [];
      const parameters = corpus.members.sectionMembers(contract, keys[section]).map(corpus.members.memberName);
      if (typeof template === "string" && sameList(placeholders, parameters)) return [];
      const message = say("contract_template_placeholders", { key: keys[key], template: shown(template), placeholders: shown(placeholders), section: keys[section], parameters: shown(parameters) });
      return [failure(code, file, message)];
    });
  });
}
