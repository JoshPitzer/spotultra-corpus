import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { attribute } from "../src/commands/attribute.mjs";
import { commitAll, createFixture, deleteUrl, fabricEvidence, listUrl, powerBiEvidence, specPath } from "./support/fixture.mjs";
import { config, options } from "./support/options.mjs";

let fixture;

beforeEach(() => {
  fixture = createFixture();
  commitAll(fixture.corpus);
});

afterEach(() => fixture.remove());

const run = (operations) => attribute(options(fixture, { docs: fixture.docs, reference: fixture.reference, operations }), config);

describe("attribute", () => {
  it("moves spec text under a spec-record heading with its locators and leaves reference-only text", () => {
    run("fabric/1");
    const card = fixture.read("fabric/1/evidence.md");
    const specBlock = card.slice(card.indexOf(`### \`${specPath}\` (spec record)`), card.indexOf(`### ${listUrl}`));
    assert.match(specBlock, /"Returns a list of things the caller can access\. This API supports pagination\." \(`paths\["\/v1\/things"\]\["get"\]\.summary`, `paths\["\/v1\/things"\]\["get"\]\.description`\)/);
    assert.match(specBlock, /429 Too Many Requests: "The service rate limit was exceeded for this caller\." \(`paths\["\/v1\/things"\]\["get"\]\.responses\["429"\]\.description`\)/);
    assert.match(card.slice(card.indexOf(`### ${listUrl}`)), /Throttling: "Thing calls are limited/);
  });

  it("moves documentation text under the source file's address and drops the emptied page heading", () => {
    run("fabric/1");
    const card = fixture.read("fabric/1/evidence.md");
    assert.match(card, /### https:\/\/github\.com\/MicrosoftDocs\/fabric-docs\/blob\/[0-9a-f]{40}\/docs\/area\/pools\.md\n\n"Custom pools/);
    assert.doesNotMatch(card, /learn\.microsoft\.com\/en-us\/fabric\/area\/pools/);
  });

  it("marks an emptied reference heading and writes only the operations asked for", () => {
    const report = run("power-bi/2");
    const card = fixture.read("power-bi/2/evidence.md");
    assert.match(card, new RegExp(`### ${deleteUrl.replace(/[.?()]/g, "\\$&")}\\n\\nResponse: 200 OK, with no body\\.`));
    assert.equal(report.files, 1);
    assert.notEqual(card, powerBiEvidence);
    assert.equal(fixture.read("fabric/1/evidence.md").includes("(spec record)"), false);
  });

  it("keeps the spacing of blank-separated lines and leaves no run of blank lines", () => {
    const spaced = fabricEvidence
      .replace('pagination."\nInterface', 'pagination."\n\nInterface')
      .replace("next page.\n429", "next page.\n\n429")
      .replace('caller."\nThrottling', 'caller."\n\nThrottling');
    fixture.write("fabric/1/evidence.md", spaced);
    commitAll(fixture.corpus);
    run("fabric/1");
    const card = fixture.read("fabric/1/evidence.md");
    assert.doesNotMatch(card, /\n\n\n/);
    assert.match(card, /pagination\." \(`[^`]+`, `[^`]+`\)\n\n429 Too Many Requests/);
    assert.match(card, /next page\.\n\nThrottling/);
  });

  it("refuses a dirty tree", () => {
    fixture.write("fabric/1/what-it-does.md", "changed\n");
    assert.throws(() => run("all"), /uncommitted change/);
  });

  it("writes nothing on a second run", () => {
    run("all");
    commitAll(fixture.corpus);
    assert.equal(run("all").files, 0);
  });

  for (const markdown of [config.markdown, { ...config.markdown, section: "==", subsection: "===", fence: "~~~" }]) {
    it("preserves fenced headings and writes one citation on repeat with " + markdown.fence, () => {
      const file = "fabric/1/evidence.md";
      const sample = [markdown.fence, markdown.section + " Display", "", "", markdown.subsection + " Example", markdown.fence].join("\n");
      const quote = '"The service rate limit was exceeded for this caller."';
      const source = [markdown.section + " " + config.documentation_section, markdown.subsection + " " + listUrl, sample, quote, ""].join("\n");
      fixture.write(file, source);
      commitAll(fixture.corpus);
      const apply = () => attribute(options(fixture, { operations: "fabric/1" }), { ...config, markdown });
      assert.equal(apply().files, 1);
      const output = fixture.read(file);
      assert.ok(output.includes(sample));
      assert.equal(output.split(quote).length, 2);
      const citation = markdown.subsection + " " + config.headings.spec.replace("{path}", specPath);
      assert.ok(output.indexOf(citation) >= 0 && output.indexOf(citation) < output.indexOf(quote));
      assert.ok(output.indexOf(quote) < output.indexOf(markdown.subsection + " " + listUrl));
      commitAll(fixture.corpus);
      assert.equal(apply().files, 0);
      assert.equal(fixture.read(file), output);
    });
  }

  for (const action of ["review", "rewrite"]) {
    it(`keeps a unit marked for ${action} and moves the eligible quote`, () => {
      const file = "fabric/1/evidence.md";
      const referenceHeading = "### " + listUrl;
      const docHeading = "### " + config.documentation.url.replace("{commit}", config.documentation.commit).replace("{path}", "docs/area/pools.md");
      const held = '"The service rate limit was exceeded for this caller."';
      const eligible = '"Custom pools must declare one default pool for the workspace configuration."';
      const input = ["## " + config.documentation_section, referenceHeading, held, "### https://learn.microsoft.com/en-us/fabric/area/pools", eligible, ""].join("\n");
      fixture.write(file, input);
      commitAll(fixture.corpus);
      const settings = { ...config, action_rules: [{ kind: "quote", attribution: "reference", action }, ...config.action_rules] };
      const apply = () => attribute(options(fixture, { operations: "fabric/1", docs: fixture.docs, reference: fixture.reference }), settings);
      assert.equal(apply().files, 1);
      const expected = ["## " + config.documentation_section, "", docHeading, "", eligible, "", referenceHeading, "", held, ""].join("\n");
      assert.equal(fixture.read(file), expected);
      commitAll(fixture.corpus);
      assert.equal(apply().files, 0);
      assert.equal(fixture.read(file), expected);
    });
  }
});
