import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fragments, sentences } from "../src/text/fragments.mjs";
import { contains, tokens } from "../src/text/tokens.mjs";
import { config } from "./support/options.mjs";

const { patterns } = config;

describe("tokens", () => {
  it("drops link targets and tags and lower-cases words", () => {
    assert.deepEqual(tokens("Supports [Pagination](/rest/x)<br>now", patterns), ["supports", "pagination", "now"]);
  });

  it("finds a contiguous word run and rejects a gapped one", () => {
    const haystack = ` ${tokens("the service rate limit was exceeded", patterns).join(" ")} `;
    assert.equal(contains(haystack, tokens("rate limit was", patterns)), true);
    assert.equal(contains(haystack, tokens("service limit", patterns)), false);
  });
});

describe("fragments and sentences", () => {
  it("splits a quote at an ellipsis and at sentence breaks", () => {
    assert.deepEqual(fragments("Starts here... ends there", patterns), [["starts", "here"], ["ends", "there"]]);
    assert.deepEqual(sentences("One thing. Two things.", patterns), [[["one", "thing"]], [["two", "things"]]]);
  });

  it("keeps a sentence whole when no capital follows the stop", () => {
    assert.equal(sentences("Version 2.0 is the default.", patterns).length, 1);
  });
});
