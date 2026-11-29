import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { check } from "../src/commands/check.mjs";
import { createFixture, specPath } from "./support/fixture.mjs";
import { config, options } from "./support/options.mjs";

let fixture;

beforeEach(() => {
  fixture = createFixture();
});

afterEach(() => fixture.remove());

const sound = (lines) => [
  "---",
  "plane: Fabric",
  "---",
  "",
  "## Documentation sources",
  "",
  `### \`${specPath}\` (spec record)`,
  "",
  ...lines,
  "",
  "### https://learn.microsoft.com/en-us/rest/api/fabric/core/things/list-things",
  "",
  "Interface: the list is paged with a continuation token.",
  "",
].join("\n");

const codes = () => check(options(fixture), config).detail.map((entry) => entry.code);

describe("check", () => {
  it("passes when quotes are attributed to the spec at their locators", () => {
    fixture.write("fabric/1/evidence.md", sound(['"The service rate limit was exceeded for this caller." (`paths["/v1/things"]["get"].responses["429"].description`)']));
    fixture.write("power-bi/2/evidence.md", "---\n---\n\nNo quotes here.\n");
    assert.deepEqual(codes(), []);
  });

  it("fails a ruling whose evidence quotes a reference page, and passes one that states the fact in its own words", () => {
    fixture.write("fabric/1/evidence.md", sound(['"The service rate limit was exceeded for this caller." (`paths["/v1/things"]["get"].responses["429"].description`)']));
    fixture.write("power-bi/2/evidence.md", "---\n---\n\nNo quotes here.\n");
    const page = "https://learn.microsoft.com/en-us/rest/api/fabric/core/things/list-things";
    const ruling = (evidence) => JSON.stringify({ document: "job-tracking-rulings", rules: [{ id: "JT-THING", evidence, reason: "A ruling about the list of things." }] });
    fixture.write(config.rulings.files[0], ruling(`The reference (${page}) says the list is "paged with a continuation token".`));
    assert.deepEqual(check(options(fixture), config).detail.map((entry) => [entry.check, entry.code, entry.line]), [["ruling-quotes", "reference_quote", ".rules[0].evidence"]]);
    fixture.write(config.rulings.files[0], ruling(`The reference (${page}) says the list is paged and continued with a token.`));
    assert.deepEqual(codes(), []);
  });

  it("fails a quote attributed to a reference page", () => {
    fixture.write("power-bi/2/evidence.md", "---\n---\n");
    assert.deepEqual(codes(), ["reference_quote", "reference_quote", "reference_quote"]);
  });

  it("fails a sample id in a line attributed to a reference page, but not the all-zero id", () => {
    fixture.write("power-bi/2/evidence.md", "---\n---\n");
    fixture.write("fabric/1/evidence.md", sound(["Interface: the list is paged."]).replace(
      "Interface: the list is paged with a continuation token.",
      "Sample request: `GET /v1/things/6f2a1c3e-0b4d-4e5f-8a9b-1c2d3e4f5a6b` with tenant 00000000-0000-0000-0000-000000000000.",
    ));
    assert.deepEqual(codes(), ["reference_sample_id"]);
  });

  it("fails spec quotes that are absent, mislocated or at an unknown locator", () => {
    fixture.write("power-bi/2/evidence.md", "---\n---\n");
    fixture.write("fabric/1/evidence.md", sound([
      '"Thing calls are limited to fifty calls per minute."',
      '"The service rate limit was exceeded for this caller." (`paths["/v1/things"]["get"].summary`)',
      '"The service rate limit was exceeded for this caller." (`paths["/v1/nothing"]["get"].summary`)',
    ]));
    assert.deepEqual(codes(), ["spec_quote_missing", "spec_locator_mismatch", "spec_locator_unknown"]);
  });

  it("reads a code list after a quote as text, not as locators", () => {
    fixture.write("power-bi/2/evidence.md", "---\n---\n");
    fixture.write("fabric/1/evidence.md", sound(['"The service rate limit was exceeded for this caller." (`id`, `name`)']));
    assert.deepEqual(codes(), []);
  });

  it("fails an authority statement its cited spec does not hold", () => {
    fixture.write("fabric/1/evidence.md", "---\n---\n");
    fixture.write("power-bi/2/evidence.md", "---\n---\n");
    fixture.write("fabric/1/execution-identity.json", JSON.stringify({ authority: [{ source: specPath, source_locator: "x", statement: "Words the spec never says" }] }));
    assert.deepEqual(codes(), ["authority_statement_missing"]);
  });
});
