import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { measure } from "../src/commands/measure.mjs";
import { createFixture } from "./support/fixture.mjs";
import { config, options } from "./support/options.mjs";

let fixture;

before(() => {
  fixture = createFixture();
});

after(() => fixture.remove());

const actionOf = (report, text) => report.detail.find((entry) => entry.text.includes(text))?.action ?? "none";

describe("measure", () => {
  it("classifies spec, documentation and reference-only passages", () => {
    const report = measure(options(fixture, { docs: fixture.docs, reference: fixture.reference }), config);
    assert.equal(actionOf(report, "Returns a list of things"), "attribute-spec");
    assert.equal(actionOf(report, "rate limit was exceeded"), "attribute-spec");
    assert.equal(actionOf(report, "Custom pools must declare"), "attribute-documentation");
    assert.equal(actionOf(report, "fifty calls per minute"), "rewrite");
    assert.equal(actionOf(report, "with a continuation token"), "none");
  });

  it("asks for review of unquoted lines when no reference pages are given", () => {
    const report = measure(options(fixture), config);
    assert.equal(actionOf(report, "with a continuation token"), "review");
  });
});
