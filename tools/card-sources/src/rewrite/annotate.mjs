import { findQuotes } from "../passages/quotes.mjs";

export function annotate(text, passages, config) {
  const located = passages.filter((passage) => passage.kind === config.vocabulary.kind.quote && passage.verdict.locators);
  const quoted = findQuotes(text, config.quote_pairs, config.quote_min_words, config.patterns.inlineCode)
    .map((quote) => ({ quote, passage: located.find((passage) => passage.text === quote.text) }))
    .filter(({ passage }) => passage)
    .sort((a, b) => b.quote.end - a.quote.end)
    .reduce((result, { quote, passage }) => `${result.slice(0, quote.end)}${suffix(passage.verdict.locators, config)}${result.slice(quote.end)}`, text);
  const statement = passages.find((passage) => passage.kind === config.vocabulary.kind.statement && passage.verdict.locators);
  return statement && located.length === 0 ? `${quoted}${suffix(statement.verdict.locators, config)}` : quoted;
}

function suffix(locators, config) {
  return config.locator.replace("{locators}", locators.map((locator) => config.locator_item.replace("{locator}", locator)).join(config.locator_separator));
}
