import { checkNames } from "../diagnostics.mjs";
import { operationCards } from "../corpus/cards.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile, operationIdentity } from "../corpus/layout.mjs";
import { diagnostic, shown } from "./failure.mjs";

export const cardsCheck = { name: checkNames.cards, run };

const written = (frontMatter, key, value) => (value !== undefined && frontMatter.quoted.includes(key) ? JSON.stringify(value) : value);

const sameList = (left, right) => left.length === right.length && left.every((item, position) => item === right[position]);

function run(corpus) {
  const { config } = corpus;
  const { front_matter: frontMatter, contract_keys: contractKeys } = config.operation;
  const capabilityPattern = new RegExp(frontMatter.capability_pattern);
  return corpus.operations.flatMap((operation) => {
    const contract = corpus.json(contractFile(config, operation.folder));
    const expected = {
      ...operationIdentity(config, operation),
      ...Object.fromEntries(Object.entries(frontMatter.from_contract).map(([key, role]) => [key, fieldOf(contract, contractKeys[role])])),
    };
    return operationCards(corpus, operation).flatMap((entry) =>
      cardFailures({ frontMatter, capabilityPattern }, entry, { ...expected, [frontMatter.document]: entry.card }),
    );
  });
}

function cardFailures({ frontMatter, capabilityPattern }, { file, fields }, expected) {
  if (fields === undefined) return [diagnostic("card_front_matter_invalid", file)];
  const keys = Object.keys(fields);
  const order = sameList(keys, frontMatter.keys) ? [] : [diagnostic("card_keys_mismatch", file, { keys: shown(keys), expected: shown(frontMatter.keys) })];
  const values = Object.entries(expected)
    .map(([key, value]) => [key, written(frontMatter, key, value)])
    .filter(([key, value]) => value !== undefined && fields[key] !== value)
    .map(([key, value]) => diagnostic("card_field_mismatch", file, { key, value: shown(fields[key]), expected: shown(value) }));
  const capability = fields[frontMatter.capability];
  const capabilityValid = typeof capability === "string" && capabilityPattern.test(capability);
  const capabilityFailures = capabilityValid
    ? []
    : [diagnostic("card_capability_invalid", file, { key: frontMatter.capability, value: shown(capability) })];
  return [...order, ...values, ...capabilityFailures];
}
