import { names } from "../corpus/operation-reference.mjs";
import { checkNames } from "../diagnostics.mjs";
import { cardFile } from "../corpus/layout.mjs";
import { firstParagraph } from "../corpus/markdown-section.mjs";
import { retiredOperations } from "../corpus/retired.mjs";
import { replacementsOf } from "../../../shared/retirement/marker.mjs";
import { diagnostic } from "./failure.mjs";

export const retiredStatementCheck = { name: checkNames.retiredStatement, run };

function run(corpus) {
  const { config } = corpus;
  const { card, heading } = config.retirement.statement;
  return [...retiredOperations(corpus)].flatMap(([key, operation]) => {
    const file = `${key}/${cardFile(config, card)}`;
    const text = corpus.text(file);
    if (text === undefined) return [];
    const paragraph = firstParagraph(text, heading);
    if (paragraph === undefined) return [diagnostic("retired_statement_missing", file, { heading })];
    return replacementsOf(operation.marker, config.retirement)
      .filter((planeId) => !names(paragraph, planeId, config.operation_reference))
      .map((planeId) => diagnostic("retired_statement_replacement_unnamed", file, { heading, planeId }));
  });
}
