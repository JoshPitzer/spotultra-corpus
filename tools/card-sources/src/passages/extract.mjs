import { fragments, sentences } from "../text/fragments.mjs";
import { tokens } from "../text/tokens.mjs";
import { attributionOf } from "./attribution.mjs";
import { findQuotes } from "./quotes.mjs";
import { units } from "./units.mjs";

export function cardPassages(card, config) {
  return units(card.lines, card.bodyStart, config).flatMap((unit) => unitPassages(card, unit, config));
}

function unitPassages(card, unit, config) {
  const text = unit.lines.join("\n");
  const attribution = attributionOf(unit, text, config);
  const base = { file: card.file, card: card.card, line: unit.start + 1, end: unit.start + unit.lines.length, section: unit.section, heading: unit.heading, attribution };
  if (unit.kind === config.vocabulary.kind.code) return [{ ...base, kind: config.vocabulary.kind.code, text, parts: [tokens(unit.lines.slice(1, -1).join("\n"), config.patterns)] }];
  const quotes = findQuotes(text, config.quote_pairs, config.quote_min_words, config.patterns.inlineCode);
  const passages = quotes.map((quote) => ({
    ...base,
    kind: config.vocabulary.kind.quote,
    text: quote.text,
    after: text.slice(quote.end),
    parts: fragments(quote.text, config.patterns),
    sentences: sentences(quote.text, config.patterns),
  }));
  const { source, via, kind } = config.vocabulary;
  if (attribution.kind === source.reference && attribution.via === via.heading) {
    passages.push({ ...base, kind: kind.statement, text, parts: outside(text, quotes, config) });
  } else if (attribution.kind !== source.documentation && attribution.kind !== source.spec) {
    passages.push({ ...base, kind: kind.prose, text, parts: outside(text, quotes, config) });
  }
  return passages;
}

function outside(text, quotes, config) {
  const segments = [];
  let from = 0;
  for (const quote of quotes) {
    segments.push(text.slice(from, quote.start));
    from = quote.end;
  }
  segments.push(text.slice(from));
  return segments
    .map((segment) => tokens(segment.replace(config.patterns.plainMask, " "), config.patterns))
    .filter((part) => part.length >= config.quote_min_words);
}
