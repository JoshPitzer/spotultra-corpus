import assert from "node:assert/strict";
import { test } from "node:test";
import { frontMatter, isWrite, readFrontMatter } from "../lib/cards/front-matter.mjs";
import { replaceParagraph, replaceSection } from "../lib/cards/sections.mjs";
import { config } from "./support/fixture.mjs";

const contract = { plane: "Fabric", spotultra_id: "7", operation: "X_Get", method: "POST", path: "/v1/x", host: "api.fabric.microsoft.com", effect: "read" };

test("writes front matter from the contract", () => {
  const text = frontMatter({ contract, capability: "x/x/get", flags: { beta: "true" }, document: "what-it-does", contractRules: config.contract, keys: config.cards.frontMatter });
  const parsed = readFrontMatter(`${text}\n\nbody`);
  assert.equal(parsed.values.path, "/v1/x?beta=true");
  assert.equal(parsed.values.spotultra_id, '"7"');
  assert.equal(parsed.values.is_write, "false");
  assert.equal(isWrite({ method: "POST" }, config.contract), true);
});

test("rejects a card without front matter", () => {
  assert.equal(readFrontMatter("# no front matter\n"), null);
});

test("replaces its own paragraph and section on every run", () => {
  const body = "\n# H\n\n## Limitations\n\nFirst.\n\nDeprecated: old.\n";
  const once = replaceParagraph(body, "## Limitations", "Deprecated:", "Deprecated: new.");
  assert.equal(once, "\n# H\n\n## Limitations\n\nFirst.\n\nDeprecated: new.\n");
  assert.equal(replaceParagraph(once, "## Limitations", "Deprecated:", "Deprecated: new."), once);
  const section = replaceSection(once, "## Deprecation", "Basis.");
  assert.equal(replaceSection(section, "## Deprecation", "Basis."), section);
  assert.match(section, /## Deprecation\n\nBasis.\n$/);
});

test("refuses to place a paragraph under a heading the card lacks", () => {
  assert.throws(() => replaceParagraph("# H\n", "## Limitations", "Deprecated:", "x"), /no ## Limitations/);
});
