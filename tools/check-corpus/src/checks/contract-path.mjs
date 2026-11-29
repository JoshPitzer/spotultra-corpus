import { checkNames, say } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { failure, shown } from "./failure.mjs";

export const contractPathCheck = { name: checkNames.contractPath, run };

const sameList = (left, right) => left.length === right.length && left.every((item, position) => item === right[position]);

function run(corpus) {
  const { contract_keys: keys, path_placeholder: placeholder } = corpus.config.operation;
  const pattern = new RegExp(placeholder, "g");
  return corpus.operations.flatMap((operation) => {
    const file = contractFile(corpus.config, operation.folder);
    const contract = corpus.json(file);
    if (contract === undefined) return [];
    const path = fieldOf(contract, keys.path);
    const placeholders = typeof path === "string" ? [...path.matchAll(pattern)].map((match) => match[1]) : [];
    const parameters = corpus.members.sectionMembers(contract, keys.path_parameters).map(corpus.members.memberName);
    if (typeof path === "string" && sameList(placeholders, parameters)) return [];
    const message = say("contract_path_placeholders", { key: keys.path, path: shown(path), placeholders: shown(placeholders), section: keys.path_parameters, parameters: shown(parameters) });
    return [failure("contract_path_parameters_mismatch", file, message)];
  });
}
