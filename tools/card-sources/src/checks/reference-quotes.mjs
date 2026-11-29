import { failure } from "./failure.mjs";

export function referenceQuotes(passages, context) {
  return passages
    .filter((passage) => (passage.kind === context.config.vocabulary.kind.quote || passage.kind === context.config.vocabulary.kind.code) && passage.attribution.kind === context.config.vocabulary.source.reference)
    .map((passage) => failure(context.config.diagnostics.reference_quote, passage.file, passage.line, { kind: passage.kind, target: passage.attribution.target }));
}
