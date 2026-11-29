import { rulingPassages } from "../passages/rulings.mjs";
import { failure } from "./failure.mjs";

export function rulingQuotes(_passages, context) {
  return rulingPassages(context.root, context.config)
    .filter((passage) => passage.attribution.kind === context.config.vocabulary.source.reference)
    .map((passage) => failure(context.config.diagnostics.reference_quote, passage.file, passage.line, { kind: passage.kind, target: passage.attribution.target }));
}
