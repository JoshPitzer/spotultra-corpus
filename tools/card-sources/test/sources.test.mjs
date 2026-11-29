import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { documentForUrl, findInDocumentation, loadDocumentation } from "../src/sources/documentation.mjs";
import { locateInSpec, loadSpec } from "../src/sources/spec.mjs";
import { tokens } from "../src/text/tokens.mjs";
import { sentences } from "../src/text/fragments.mjs";
import { createFixture, docsUrl, specPath } from "./support/fixture.mjs";
import { config } from "./support/options.mjs";

const { patterns } = config;
let fixture;

before(() => {
  fixture = createFixture();
});

after(() => fixture.remove());

describe("spec", () => {
  it("locates a quote in one string, or sentence by sentence across strings", () => {
    const spec = loadSpec(fixture.corpus, specPath, patterns, config.annotation_prefix);
    const own = ["paths", "/v1/things", "get"];
    assert.deepEqual(locateInSpec(spec, [tokens("the service rate limit was exceeded", patterns)], [], own), ['paths["/v1/things"]["get"].responses["429"].description']);
    const text = "Returns a list of things the caller can access. This API supports pagination.";
    assert.deepEqual(locateInSpec(spec, [tokens(text, patterns)], sentences(text, patterns), own), ['paths["/v1/things"]["get"].summary', 'paths["/v1/things"]["get"].description']);
  });

  it("prefers a string the quote matches almost whole over a longer string of the operation", () => {
    const spec = loadSpec(fixture.corpus, specPath, patterns, config.annotation_prefix);
    const own = ["paths", "/v1/things", "get"];
    assert.deepEqual(locateInSpec(spec, [tokens("The thing name", patterns)], [], own, config.locator_exact_coverage), ['definitions["Thing"].properties.name.description']);
    assert.deepEqual(locateInSpec(spec, [tokens("thing name is already", patterns)], [], own, config.locator_exact_coverage), ['paths["/v1/things"]["get"].responses.default.description']);
  });

  it("counts path keys as spec text for comparison but never locates a quote in one", () => {
    const spec = loadSpec(fixture.corpus, specPath, patterns, config.annotation_prefix);
    assert.equal(spec.all.includes(" v1 0 myorg things thingid "), true);
    assert.equal(locateInSpec(spec, [tokens("myorg things thingId", patterns)], [], null), null);
  });

  it("does not read the corpus's own annotations as spec text", () => {
    const spec = loadSpec(fixture.corpus, specPath, patterns, config.annotation_prefix);
    assert.equal(locateInSpec(spec, [tokens("PowerBI", patterns)], [], null), null);
    assert.deepEqual(locateInSpec(spec, [tokens("Thing.Read.All", patterns)], [], null), ['paths["/v1/things"]["get"].description']);
  });

  it("returns nothing for words the spec does not hold", () => {
    const spec = loadSpec(fixture.corpus, specPath, patterns, config.annotation_prefix);
    assert.equal(locateInSpec(spec, [tokens("limited to fifty calls per minute", patterns)], [], null), null);
  });
});

describe("documentation", () => {
  it("maps a published page to its source file and finds a long run anywhere", () => {
    const documentation = loadDocumentation(fixture.docs, config.documentation.root, patterns);
    assert.equal(documentForUrl(documentation, docsUrl, patterns, config.documentation.root).path, "docs/area/pools.md");
    assert.equal(findInDocumentation(documentation, [tokens("must declare one default pool", patterns)]), "docs/area/pools.md");
  });

  it("finds nothing for an unknown page or absent words", () => {
    const documentation = loadDocumentation(fixture.docs, config.documentation.root, patterns);
    assert.equal(documentForUrl(documentation, "https://learn.microsoft.com/en-us/fabric/none/here", patterns, config.documentation.root), null);
    assert.equal(findInDocumentation(documentation, [tokens("words that appear nowhere", patterns)]), null);
  });
});
