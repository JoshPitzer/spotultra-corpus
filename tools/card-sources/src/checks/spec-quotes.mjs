import { contains } from "../text/tokens.mjs";
import { findInSpec, stringAt } from "../sources/spec.mjs";
import { failure } from "./failure.mjs";

export function specQuotes(passages, context) {
  return passages
    .filter((passage) => passage.kind === context.config.vocabulary.kind.quote && passage.attribution.kind === context.config.vocabulary.source.spec)
    .flatMap((passage) => verify(passage, context.specAt(passage.attribution.target), context.config));
}

function verify(passage, spec, config) {
  const locators = locatorsAfter(passage.after, config.patterns);
  if (locators.length === 0) return findInSpec(spec, passage.parts, null) ? [] : [failure(config.diagnostics.spec_quote_missing, passage.file, passage.line, { path: spec.path, text: passage.text })];
  const strings = locators.map((locator) => stringAt(spec, locator));
  if (strings.some((entry) => !entry)) return [failure(config.diagnostics.spec_locator_unknown, passage.file, passage.line, { locators: locators.join(config.locator_separator), path: spec.path })];
  const pieces = passage.sentences.length ? passage.sentences : [passage.parts];
  const whole = strings.some((entry) => passage.parts.every((part) => contains(entry.text, part)));
  const each = pieces.every((piece) => strings.some((entry) => piece.every((part) => contains(entry.text, part))));
  return whole || each ? [] : [failure(config.diagnostics.spec_locator_mismatch, passage.file, passage.line, { locators: locators.join(config.locator_separator), text: passage.text })];
}

function locatorsAfter(after, patterns) {
  const suffix = patterns.locatorSuffix.exec(after);
  return suffix ? [...suffix[1].matchAll(patterns.locatorItem)].map((match) => match[1]) : [];
}
