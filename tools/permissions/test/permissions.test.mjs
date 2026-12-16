import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { deriveScopes, scopeSection, validateScopes } from "../derive.mjs";
import { syncPermissions } from "../identities.mjs";
import { widgetScenario } from "../../update-operations/test/support/scenario.mjs";
import { write, upstreamSwagger } from "../../update-operations/test/support/fixture.mjs";
import { repositoryRoot } from "../../update-operations/lib/config.mjs";

const read = relative => JSON.parse(readFileSync(new URL(relative, import.meta.url), "utf8"));
const rulings = read("../../rulings/permission-rulings.json");
const ids = read("../../../index.json").ids;
const live = Object.entries(ids).flatMap(([plane, entries]) => Object.entries(entries).filter(([, entry]) => !entry.retired).map(([id]) => plane + "/" + id));
const rules = Object.fromEntries(live.map(key => [key, read("../../../" + key + "/execution-identity.json").delegated_scopes]));
const groups = key => rules[key].all_of.map(group => group.any_of);

test("each live operation has exactly one reproducible permission entry", () => {
  assert.equal(syncPermissions(repositoryRoot, "check").operations, live.length);
  for (const key of live) assert.ok(rules[key], key);
});

test("build repairs stale and missing scopes, preserves authority and leaves retired identities untouched", t => {
  const version = upstreamSwagger();
  version.swagger.paths["/workspaces/{workspaceId}/widgets"].get.description += "\n## Required Scope\nWidget.Read.All";
  const fixture = widgetScenario({ versions: [version] });
  t.after(fixture.remove);
  const file = "fabric/228/execution-identity.json";
  const retired = "fabric/229/execution-identity.json";
  const original = fixture.json(file);
  const untouched = fixture.text(retired);
  assert.deepEqual(original.delegated_scopes, { kind: "required", all_of: [{ any_of: ["Widget.Read.All"] }] });
  const index = fixture.json("index.json");
  index.ids.fabric["229"].retired = { reason: "Retired fixture" };
  write(fixture.root, "index.json", index);
  for (const delegated_scopes of [undefined, { kind: "none" }]) {
    write(fixture.root, file, { ...original, delegated_scopes });
    assert.throws(() => syncPermissions(fixture.root, "check", {}), /fabric\/228 stale delegated scopes/u);
    assert.deepEqual(syncPermissions(fixture.root, "build", {}), { operations: 1, required: 1 });
    assert.deepEqual(fixture.json(file), original);
    assert.equal(fixture.text(retired), untouched);
    assert.equal(syncPermissions(fixture.root, "check", {}).operations, 1);
  }
});

test("a mismatched identity or unused ruling stops the build before any write", t => {
  const fixture = widgetScenario();
  t.after(fixture.remove);
  const first = "fabric/228/execution-identity.json";
  const last = "fabric/229/execution-identity.json";
  write(fixture.root, first, { ...fixture.json(first), delegated_scopes: { kind: "none" } });
  const before = fixture.text(first);
  assert.throws(() => syncPermissions(fixture.root, "build", { "fabric/999": {} }), /Unused permission ruling/u);
  write(fixture.root, last, { ...fixture.json(last), operation: "Wrong" });
  assert.throws(() => syncPermissions(fixture.root, "build", {}), /fabric\/229 execution identity mismatch/u);
  assert.equal(fixture.text(first), before);
});

test("scope sections preserve conjunctions, alternatives and mixed forms", () => {
  assert.deepEqual(groups("fabric/153"), [["Capacity.ReadWrite.All"], ["Workspace.ReadWrite.All"]]);
  assert.deepEqual(groups("fabric/212"), [["DataPipeline.Execute.All", "Item.Execute.All"], ["DataPipeline.ReadWrite.All", "Item.ReadWrite.All"]]);
  assert.deepEqual(groups("fabric/400"), [["KQLDatabase.ReadWrite.All", "Item.ReadWrite.All"], ["OneLake.ReadWrite.All"]]);
  assert.deepEqual(groups("power-bi/206"), [["Report.ReadWrite.All", "Report.Read.All"], ["Report.ReadWrite.All", "Dataset.Read.All"]]);
  assert.equal(groups("power-bi/144").length, 3);
  assert.deepEqual(groups("fabric/370"), [["Item.Execute.All", "{itemType}.Execute.All"]]);
  assert.equal(rules["fabric/344"].all_of[0].item_type_from, "body:type");
});

test("an example, neighboring route or missing statement cannot confer a scope", () => {
  assert.equal(rules["power-bi/187"].kind, "unspecified");
  assert.equal(rules["power-bi/73"].kind, "none");
  assert.equal(rules["power-bi/268"].kind, "application_only");
  assert.equal(rules["fabric/91"].kind, "inherited");
  assert.equal(rules["onelake/15"].kind, "unspecified");
  assert.equal(rules["fabric/674"].kind, "unspecified");
  assert.equal(scopeSection("## Required Scope\n\n## Related\nReport.Read.All"), "");
  assert.equal(scopeSection("  ## Required Delegated Scopes: \r\n  User.Read.All\r\n  ## Permissions\r\nOther.Read.All"), "User.Read.All");
  assert.ok(!groups("fabric/350").flat().includes("Notebook.Read.All"));
});

test("reviewed exceptions stay tied to their source and conditional members", () => {
  assert.deepEqual(groups("fabric/93"), ["Tenant.Read.All Tenant.ReadWrite.All".split(" ")]);
  assert.deepEqual(groups("fabric/349"), groups("fabric/93"));
  assert.equal(groups("fabric/629")[0][0], "SQLEndpoint.Read.All");
  for (const id of ["fabric/670", "fabric/672"]) assert.ok(groups(id)[0].includes("Item.ReadWrite.All"));
  assert.deepEqual(rules["fabric/837"].all_of[1].when, { input: "body:scopeType", equals: "Capacity" });
  assert.throws(() => deriveScopes({ description: "## Required Scope\nChanged.Read.All" }, {}, rulings["fabric/93"]), /changed source/u);
  assert.throws(() => validateScopes(rules["power-bi/4"], {}), /Invalid scope condition/u);
});

test("unrecognized combinations and empty, duplicate or malformed options require review", () => {
  const parse = text => deriveScopes({ description: "## Required Scope\n" + text }, {});
  assert.throws(() => parse("A.Read or B.Read and C.Read"), /Ambiguous/u);
  assert.throws(() => validateScopes(parse("A.Read unless B.Read"), {}), /Invalid scope alternatives/u);
  for (const any_of of [[], ["A.Read", "a.read"], ["invalid value"]]) {
    assert.throws(() => validateScopes({ kind: "required", all_of: [{ any_of }] }, {}), /Invalid scope alternatives/u);
  }
});
