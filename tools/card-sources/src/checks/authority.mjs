import { locateInSpec } from "../sources/spec.mjs";
import { failure } from "./failure.mjs";

export function authorityStatements(passages, context) {
  return passages
    .filter((passage) => passage.kind === context.config.vocabulary.kind.authority && passage.attribution.kind === context.config.vocabulary.source.spec)
    .filter((passage) => !locateInSpec(context.specAt(passage.attribution.target), passage.parts, passage.sentences, null))
    .map((passage) => failure(context.config.diagnostics.authority_statement_missing, passage.file, null, { entry: passage.entry, target: passage.attribution.target }));
}
