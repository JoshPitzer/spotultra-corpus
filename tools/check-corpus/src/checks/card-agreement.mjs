import { checkNames } from "../diagnostics.mjs";
import { operationCards } from "../corpus/cards.mjs";
import { diagnostic, shown } from "./failure.mjs";

export const cardAgreementCheck = { name: checkNames.cardAgreement, run };

function run(corpus) {
  const own = corpus.config.operation.front_matter.document;
  return corpus.operations.flatMap((operation) => {
    const [first, ...rest] = operationCards(corpus, operation).filter(({ fields }) => fields !== undefined);
    return rest.flatMap(({ file, fields }) =>
      Object.keys(fields)
        .filter((key) => key !== own && Object.hasOwn(first.fields, key) && fields[key] !== first.fields[key])
        .map((key) => diagnostic("card_field_disagreement", file, { key, value: shown(fields[key]), file: first.file, first: shown(first.fields[key]) })),
    );
  });
}
