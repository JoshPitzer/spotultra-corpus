import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { balanced, findQuotes } from "../src/passages/quotes.mjs";
import { units } from "../src/passages/units.mjs";
import { config } from "./support/options.mjs";

describe("quotes", () => {
  it("finds straight and curly quotes of at least the minimum words", () => {
    const quotes = findQuotes("a \"one two three\" b “four five six” c \"short\"", config.quote_pairs, config.quote_min_words, config.patterns.inlineCode);
    assert.deepEqual(quotes.map((quote) => quote.text), ["one two three", "four five six"]);
  });

  it("ignores quotes inside inline code", () => {
    assert.deepEqual(findQuotes("`\"one two three\"` only", config.quote_pairs, config.quote_min_words, config.patterns.inlineCode), []);
  });

  it("reports an open quote as unbalanced", () => {
    assert.equal(balanced("an \"open quote", config.quote_pairs, config.patterns.inlineCode), false);
    assert.equal(balanced("a \"closed quote\"", config.quote_pairs, config.patterns.inlineCode), true);
  });
});

describe("units", () => {
  it("keeps a wrapped quote in one unit and records its headings", () => {
    const lines = ["## Documentation sources", "### https://example.invalid/a", "First line \"opens", "and closes\" here.", "Second line."];
    const result = units(lines, 0, config);
    assert.deepEqual(result.map((unit) => unit.lines.length), [2, 1]);
    assert.equal(result[0].heading, "https://example.invalid/a");
    assert.equal(result[0].section, "Documentation sources");
  });

  it("starts a new unit at each list item and keeps fenced code whole", () => {
    const result = units(["- one", "- two", "```json", "{\"a\": 1}", "```"], 0, config);
    assert.deepEqual(result.map((unit) => unit.kind), ["text", "text", "code"]);
  });
});
