import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { check } from "../src/commands/check.mjs";
import { measure } from "../src/commands/measure.mjs";
import { createFixture, specPath } from "./support/fixture.mjs";
import { config, options } from "./support/options.mjs";

const lastPublished = "https://github.com/microsoft/fabric-rest-api-specs/blob/6bc50a0b1502fce598bb0257fc077be07c7e2279/core/swagger.json";

const retiredEvidence = [
  "---",
  "plane: Fabric",
  'spotultra_id: "1"',
  "document: evidence",
  "---",
  "",
  "# Fabric 1 — Things_List",
  "",
  "## Spec source",
  "",
  `\`${specPath}\` — the operation located by \`"x-spotultra-spotultra-id": "1"\` on the Fabric plane.`,
  "",
  "## Retirement",
  "",
  "Microsoft stopped publishing `GET /v1/things` in its Fabric REST specifications between two compared commits.",
  "",
  "- Removed on: not stated by the recorded evidence",
  `- Last published at: \`core/swagger.json\` \`paths["/things"].get\`, ${lastPublished}`,
  "- Replaced by: power-bi/2 (`Things_Delete`).",
  "",
].join("\n");

const retiredSummary = [
  "---",
  "plane: Fabric",
  'spotultra_id: "1"',
  "document: what-it-does",
  "---",
  "",
  "## What it does",
  "",
  "Retired: Microsoft no longer publishes this operation. Use power-bi/2 (`Things_Delete`) instead.",
  "",
].join("\n");

let fixture;

before(() => {
  fixture = createFixture();
  fixture.write("fabric/1/evidence.md", retiredEvidence);
  fixture.write("fabric/1/what-it-does.md", retiredSummary);
  fixture.write("power-bi/2/evidence.md", "---\n---\n\nNo quotes here.\n");
});

after(() => fixture.remove());

const retiredPassages = (report) => report.detail.filter((entry) => entry.file.startsWith("fabric/1/"));

describe("reduced cards of a retired operation", () => {
  it("pass every check", () => {
    assert.deepEqual(check(options(fixture), config).detail, []);
  });

  it("need no action when measured, with or without the reference pages", () => {
    assert.deepEqual(retiredPassages(measure(options(fixture, { docs: fixture.docs, reference: fixture.reference }), config)), []);
    assert.deepEqual(retiredPassages(measure(options(fixture), config)), []);
  });
});
