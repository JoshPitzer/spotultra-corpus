import { documentForUrl, findInDocument, findInDocumentation } from "../sources/documentation.mjs";
import { containedInReference, sharesReferenceText } from "../sources/reference.mjs";
import { hasWindowIn } from "../sources/windows.mjs";
import { locateInSpec } from "../sources/spec.mjs";

export function classify(passage, context, config) {
  if (passage.parts.length === 0) return { source: config.vocabulary.source.empty };
  const spec = passage.attribution.kind === config.vocabulary.source.spec ? context.specAt(passage.attribution.target) : context.spec;
  const located = passage.kind !== config.vocabulary.kind.prose && spec && locateInSpec(spec, passage.parts, passage.sentences ?? [], spec === context.spec ? context.own : null, config.locator_exact_coverage);
  if (located) return { source: config.vocabulary.source.spec, spec: spec.path, locators: located };
  if (passage.kind === config.vocabulary.kind.prose) return referenceClass(passage, context, config);
  const document = context.documentation && documentationMatch(passage, context.documentation, config);
  if (document) return { source: config.vocabulary.source.documentation, document };
  return referenceClass(passage, context, config);
}

function referenceClass(passage, context, config) {
  if (!context.reference) return { source: passage.kind === config.vocabulary.kind.statement ? config.vocabulary.source.unchecked : config.vocabulary.source.unfound };
  if (passage.kind === config.vocabulary.kind.prose) return hasWindowIn(passage.parts, config.shared_run_tokens, context.reference.windows, context.specWindows) ? { source: config.vocabulary.source.reference } : { source: config.vocabulary.source.unfound };
  const urls = passage.attribution.kind === config.vocabulary.source.reference ? [passage.attribution.target] : context.pages;
  const pages = urls.map((url) => context.reference.pages.get(url)).filter(Boolean);
  const reproduced = pages.some(
    (page) => sharesReferenceText(page, passage.parts, context.spec.all, config.shared_run_tokens) || (passage.kind !== config.vocabulary.kind.statement && containedInReference(page, passage.parts)),
  );
  if (reproduced) return { source: config.vocabulary.source.reference };
  if (passage.attribution.kind === config.vocabulary.source.reference && pages.length === 0) return { source: config.vocabulary.source.unchecked };
  return { source: config.vocabulary.source.unfound };
}

function documentationMatch(passage, documentation, config) {
  const page = passage.attribution.kind === config.vocabulary.source.documentation && documentForUrl(documentation, passage.attribution.target, config.patterns, config.documentation.root, config);
  if (page) return findInDocument(page, passage.parts);
  return passage.parts.flat().length >= config.documentation_min_tokens ? findInDocumentation(documentation, passage.parts) : null;
}
