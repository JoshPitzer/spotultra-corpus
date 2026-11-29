import assert from "node:assert/strict";
import { test } from "node:test";
import { deriveIdentity } from "../lib/identity/derive.mjs";
import { config, identityTable } from "./support/fixture.mjs";

const derive = (description) => deriveIdentity({ operation: { description }, pathKey: "/v1/x", method: "get", specPath: "tools/sources/authoring/x/actions/x.json", rules: config.identity });

test("reads the identity table of a spec description", () => {
  const either = derive(identityTable);
  assert.equal(either.execution_identity, "either");
  assert.equal(either.authority[0].source_locator, 'paths["/v1/x"]["get"].description § "## Microsoft Entra supported identities" identity table');
  assert.equal(derive(identityTable.replace("| Yes |\n\n## Interface", "| No |\n\n## Interface")).execution_identity, "delegated_only");
  assert.equal(derive(identityTable.replace("| User | Yes |", "| User | No |")).execution_identity, "application_only");
});

test("derives nothing without an identity table or when neither identity is supported", () => {
  assert.equal(derive("## Permissions\n\nAdmin."), null);
  assert.equal(derive(identityTable.replaceAll("| Yes |", "| No |")), null);
});
