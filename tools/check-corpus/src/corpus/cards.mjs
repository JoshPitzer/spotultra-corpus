import { parseFrontMatter } from "./front-matter.mjs";
import { cardFile } from "./layout.mjs";

export function operationCards(corpus, operation) {
  return corpus.config.operation.cards.flatMap((card) => {
    const file = `${operation.folder}/${cardFile(corpus.config, card)}`;
    const text = corpus.text(file);
    return text === undefined ? [] : [{ card, file, fields: parseFrontMatter(text) }];
  });
}
