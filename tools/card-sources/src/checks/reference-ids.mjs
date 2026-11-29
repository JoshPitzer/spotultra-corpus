import { failure } from "./failure.mjs";

export function referenceIds(passages, context) {
  const ignored = new Set(context.config.sample_id.ignore.map((id) => id.toLowerCase()));
  return passages
    .filter((passage) => [context.config.vocabulary.kind.statement, context.config.vocabulary.kind.prose, context.config.vocabulary.kind.code].includes(passage.kind) && passage.attribution.kind === context.config.vocabulary.source.reference)
    .flatMap((passage) =>
      [...new Set((passage.text.match(context.config.patterns.sampleId) ?? []).map((id) => id.toLowerCase()))]
        .filter((id) => !ignored.has(id))
        .map((id) => failure(context.config.diagnostics.reference_sample_id, passage.file, passage.line, { id, target: passage.attribution.target })),
    );
}
