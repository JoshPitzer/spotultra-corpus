import { readCard } from "../corpus/cards.mjs";
import { authorityPassages } from "./authority.mjs";
import { actionFor } from "./action.mjs";
import { classify } from "./classify.mjs";
import { cardPassages } from "./extract.mjs";
import { operationContext } from "../context.mjs";

export function collectPassages(root, operation, config) {
  const cards = config.cards.map((card) => readCard(root, operation, card, config.markdown)).filter(Boolean);
  return [...cards.flatMap((card) => cardPassages(card, config)), ...authorityPassages(root, operation, config)];
}

export function operationPassages(root, operation, specAt, sources, config) {
  const passages = collectPassages(root, operation, config);
  const pages = [...new Set(passages.filter((passage) => passage.attribution.kind === config.vocabulary.source.reference).map((passage) => passage.attribution.target))];
  const context = operationContext(operation, specAt, sources, pages);
  return passages.map((passage) => {
    const verdict = classify(passage, context, config);
    return { ...passage, plane: operation.plane, id: operation.id, verdict, action: actionFor(passage, verdict, config) };
  });
}
