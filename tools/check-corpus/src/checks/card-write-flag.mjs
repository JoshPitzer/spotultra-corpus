import { checkNames, say } from "../diagnostics.mjs";
import { operationCards } from "../corpus/cards.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { diagnostic, shown } from "./failure.mjs";

export const cardWriteFlagCheck = { name: checkNames.cardWriteFlag, run };

function isWrite(effect, method, rule) {
  if (effect !== undefined) return effect !== rule.read_effect;
  return !rule.read_methods.includes(method);
}

function run(corpus) {
  const rule = corpus.config.operation.write_flag;
  const keys = corpus.config.operation.contract_keys;
  return corpus.operations.flatMap((operation) => {
    const contract = corpus.json(contractFile(corpus.config, operation.folder));
    if (contract === undefined) return [];
    const effect = fieldOf(contract, keys.effect);
    const method = fieldOf(contract, keys.method);
    const expected = String(isWrite(effect, method, rule));
    const basis = say("write_basis", { method, effect: shown(effect) });
    return operationCards(corpus, operation)
      .filter(({ fields }) => fields !== undefined && fields[rule.key] !== expected)
      .map(({ file, fields }) =>
        diagnostic("card_write_flag_mismatch", file, { key: rule.key, value: shown(fields[rule.key]), expected: shown(expected), basis }),
      );
  });
}
