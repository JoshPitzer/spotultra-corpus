import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { HOST, codes, fixture } from "./support/fixture.mjs";

const text = (name) => ({ name, type: "string" });
const widgetRecord = (parts) => parts.contracts[1].response.variants[0].members[0].items.members;
const WIDGET_ID = "path_parameters:widgetId";
const workspaceContext = [{ input: "path_parameters:workspaceId", from: "path_parameters:workspaceId" }];

const memberRuling = (id, operation, source) => ({
  id, operation, member: WIDGET_ID, kind: "identity",
  source: { operation: "fabric/1", records: "value", context: workspaceContext, ...source },
  reason: "The fixture names the widget this input takes by a ruling, to test how a list's naming is settled.",
});

const listRuling = (row) => ({
  id: "L-TEST-WIDGETS", operation: "fabric/1", records: "response:value[]",
  reason: "The fixture states how a widget record is identified and named, to test the list ruling.", ...row,
});

function withDelete(parts) {
  parts.contracts[9] = {
    document: "operation-contract", plane: "Fabric", spotultra_id: "9", operation: "Delete Widget", host: HOST, method: "DELETE",
    path: "/v1/workspaces/{workspaceId}/widgets/{widgetId}",
    path_parameters: parts.contracts[2].path_parameters,
    response: { variants: [{ status: 200, members: [] }] },
  };
  const path = parts.spec.paths["/v1/workspaces/{workspaceId}/widgets/{widgetId}"];
  path.delete = { "x-spotultra-spotultra-id": "9", "x-spotultra-plane": "Fabric", parameters: path.get.parameters };
}

function built(t, change) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.equal(corpus.run("check").status, 0);
  const read = (id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));
  const sourceOf = (id) => read(id).members.find((member) => member.member === WIDGET_ID).source;
  return { read, source: sourceOf("2"), list: read("1").lists[0] };
}

function refused(t, change) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1, build.stdout + build.stderr);
  assert.equal(build.json.written, 0);
  assert.equal(existsSync(corpus.derived("1")), false);
  return build;
}

test("a list states its key, name and match_on after its other keys, and its consumers repeat its name and match_on", (t) => {
  const { list, source, read } = built(t);
  assert.deepEqual(Object.keys(list), ["records", "scope", "paging", "show", "conditions", "key", "name", "match_on"]);
  assert.deepEqual(list.key, ["response:value[].id"]);
  assert.equal(list.name, "response:value[].displayName");
  assert.deepEqual(list.show, ["response:value[].displayName"]);
  assert.equal(source.name, list.name);
  assert.deepEqual(source.match_on, list.match_on);
  const workspaces = read("3").lists[0];
  const resource = list.conditions.find((condition) => condition.member === "response:value[].workspaceId").resource;
  assert.equal(resource.name, workspaces.name);
  assert.deepEqual(resource.match_on, workspaces.match_on);
});

test("a list ruling's name wins over every other, and the list is shown by it", (t) => {
  const { list, source } = built(t, (parts) => {
    widgetRecord(parts).push(text("label"));
    parts.rulings.list_names.push(listRuling({ key: ["id"], name: "label" }));
  });
  assert.equal(list.name, "response:value[].label");
  assert.deepEqual(list.show, ["response:value[].label"]);
  assert.equal(list.match_on[0], "response:value[].label");
  assert.equal(source.name, "response:value[].label");
  assert.deepEqual(source.match_on, list.match_on);
  assert.equal(source.identity, "response:value[].id");
});

test("the name that every per-input ruling on a list agrees on becomes the list's name, for every consumer", (t) => {
  const { list, source } = built(t, (parts) => {
    widgetRecord(parts).push(text("label"));
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "id", name: "label" }));
  });
  assert.equal(list.name, "response:value[].label");
  assert.deepEqual(list.show, ["response:value[].label"]);
  assert.equal(source.name, list.name);
});

test("without a ruling the list's name does not depend on what a consumer's input takes, and the consumer keeps its own identity", (t) => {
  const { list, source, read } = built(t, (parts) => {
    widgetRecord(parts).push(text("name"));
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "name" }));
  });
  assert.equal(list.name, "response:value[].displayName");
  assert.deepEqual(list.key, ["response:value[].id"]);
  assert.equal(source.identity, "response:value[].name");
  assert.equal(source.name, "response:value[].displayName");
  assert.deepEqual(source.match_on, list.match_on);
  const other = read("9").members.find((member) => member.member === WIDGET_ID).source;
  assert.equal(other.identity, "response:value[].id");
  assert.equal(other.name, list.name);
});

test("a list whose records have no name has a null name, a show without one, and consumers with a null name", (t) => {
  const { list, source } = built(t, (parts) => {
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "displayName"), 1);
  });
  assert.equal(list.name, null);
  assert.deepEqual(list.show, ["response:value[].id", "response:value[].size"]);
  assert.equal(source.name, null);
  assert.deepEqual(source.match_on, list.match_on);
});

test("a name stated for records that have no name member of their own leads show, and what they are told apart by still follows it", (t) => {
  const { list } = built(t, (parts) => {
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "displayName"), 1);
    record.push(text("label"));
    parts.rulings.list_names.push(listRuling({ key: ["id"], name: "label" }));
  });
  assert.equal(list.name, "response:value[].label");
  assert.equal(list.show[0], "response:value[].label");
  assert.ok(list.show.includes("response:value[].id") && list.show.includes("response:value[].size"), JSON.stringify(list.show));
  assert.equal(new Set(list.show).size, list.show.length);
});

test("a list ruling may give a list no name", (t) => {
  const { list, source } = built(t, (parts) => parts.rulings.list_names.push(listRuling({ key: ["id"], name: null })));
  assert.equal(list.name, null);
  assert.equal(source.name, null);
  assert.deepEqual(list.show, ["response:value[].id", "response:value[].size", "response:value[].displayName"]);
});

test("a list whose consumers disagree on its identity and whose records have no id has no settled key until a list ruling settles it", (t) => {
  const unsettled = (parts) => {
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "id"), 1, text("code"));
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "displayName" }));
    parts.rulings.members.push(memberRuling("M-TEST-DELETE-WIDGET", "fabric/9", { identity: "code" }));
  };
  const build = refused(t, unsettled);
  const failure = build.json.detail.find((entry) => entry.code === "list_key_unsettled");
  assert.deepEqual(failure, { op: "fabric/1", member: "response:value[]", code: "list_key_unsettled", detail: { identities: ["response:value[].code", "response:value[].displayName"] } });
  const { list, source } = built(t, (parts) => {
    unsettled(parts);
    parts.rulings.list_names.push(listRuling({ key: ["code"], name: "displayName" }));
  });
  assert.deepEqual(list.key, ["response:value[].code"]);
  assert.equal(source.identity, "response:value[].displayName");
});

test("per-input rulings that name a list differently are unsettled until the list ruling alone names it", (t) => {
  const disagreeing = (parts) => {
    widgetRecord(parts).push(text("label"));
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "id", name: "label" }));
    parts.rulings.members.push(memberRuling("M-TEST-DELETE-WIDGET", "fabric/9", { identity: "id", name: "displayName" }));
  };
  const build = refused(t, disagreeing);
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "list_name_unsettled"), {
    op: "fabric/1", member: "response:value[]", code: "list_name_unsettled", detail: { names: ["response:value[].displayName", "response:value[].label"] },
  });
  const { list } = built(t, (parts) => {
    disagreeing(parts);
    for (const row of parts.rulings.members) delete row.source.name;
    parts.rulings.list_names.push(listRuling({ key: ["id"], name: "label" }));
  });
  assert.equal(list.name, "response:value[].label");
});

test("refuses a list ruling on an unknown operation or records, or naming a member the records do not have", (t) => {
  const failing = (row) => codes(refused(t, (parts) => parts.rulings.list_names.push(listRuling(row))));
  assert.ok(failing({ operation: "fabric/77", key: ["id"], name: null }).includes("list_name_ruling_operation_unknown"));
  assert.ok(failing({ records: "response:widgets[]", key: ["id"], name: null }).includes("list_name_ruling_records_unknown"));
  assert.ok(failing({ key: ["id"], name: "label" }).includes("list_name_ruling_member_missing"));
  assert.ok(failing({ key: ["id", "code"], name: null }).includes("list_name_ruling_member_missing"));
});

test("refuses a list ruling whose key is not a list of distinct members or null, that still carries identity, or whose name is neither text nor null", (t) => {
  for (const row of [{ key: ["id"] }, { key: ["id"], name: 3 }, { key: [], name: null }, { key: "id", name: null }, { key: ["id", "id"], name: null }, { identity: "id", name: null }]) {
    const corpus = fixture({ change: (parts) => parts.rulings.list_names.push(listRuling(row)) });
    t.after(corpus.remove);
    const build = corpus.run("build");
    assert.equal(build.status, 2, JSON.stringify(row));
    assert.match(build.stderr, /list_name_ruling_invalid/u);
  }
});

test("a condition's resource whose identity the supplier's records do not have fails the check", (t) => {
  const build = refused(t, (parts) => parts.rulings.condition_resources.push({
    id: "CR-TEST-WORKSPACE", member: "workspaceId", kind: "identity", collection_list: `${HOST}|/v1/workspaces`,
    source: { identity: "objectId", context: [] },
    reason: "The fixture deliberately names an identity member the workspaces list does not return.",
  }));
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "condition_resource_identity_missing"), {
    op: "fabric/1", member: "response:value[].workspaceId", code: "condition_resource_identity_missing", detail: "response:value[].objectId",
  });
});

test("a record's own id is the key whatever its consumers take, and without an id even consumers that agree settle no key", (t) => {
  const byName = (parts) => {
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "displayName" }));
    parts.rulings.members.push(memberRuling("M-TEST-DELETE-WIDGET", "fabric/9", { identity: "displayName" }));
  };
  const withId = built(t, byName);
  assert.deepEqual(withId.list.key, ["response:value[].id"]);
  assert.equal(withId.source.identity, "response:value[].displayName");
  const withoutId = (parts) => {
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "id"), 1);
    byName(parts);
  };
  const build = refused(t, withoutId);
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "list_key_unsettled"), {
    op: "fabric/1", member: "response:value[]", code: "list_key_unsettled", detail: { identities: ["response:value[].displayName"] },
  });
  const nameOnly = refused(t, (parts) => {
    withoutId(parts);
    parts.rulings.list_names.push({ id: "L-TEST-WIDGETS", operation: "fabric/1", records: "response:value[]", name: "displayName", reason: "The fixture names widgets by their display name and leaves the key to the rules." });
  });
  assert.ok(codes(nameOnly).includes("list_key_unsettled"));
  const ruled = built(t, (parts) => {
    withoutId(parts);
    parts.rulings.list_names.push(listRuling({ key: ["displayName"], name: "displayName" }));
  });
  assert.deepEqual(ruled.list.key, ["response:value[].displayName"]);
});

test("a per-input ruling's null name is a stated name: all null gives the list no name, null beside a name is unsettled", (t) => {
  const stating = (first, second) => (parts) => {
    withDelete(parts);
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "id", name: first }));
    parts.rulings.members.push(memberRuling("M-TEST-DELETE-WIDGET", "fabric/9", { identity: "id", name: second }));
  };
  const { list, source } = built(t, stating(null, null));
  assert.equal(list.name, null);
  assert.equal(source.name, null);
  const build = refused(t, stating(null, "displayName"));
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "list_name_unsettled"), {
    op: "fabric/1", member: "response:value[]", code: "list_name_unsettled", detail: { names: ["response:value[].displayName", null] },
  });
});

test("a per-input ruling whose name contradicts the list ruling fails the check", (t) => {
  const build = refused(t, (parts) => {
    widgetRecord(parts).push(text("label"));
    parts.rulings.members.push(memberRuling("M-TEST-GET-WIDGET", "fabric/2", { identity: "id", name: "displayName" }));
    parts.rulings.list_names.push(listRuling({ key: ["id"], name: "label" }));
  });
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "list_name_ruling_contradicted"), {
    op: "fabric/1", member: "response:value[]", code: "list_name_ruling_contradicted",
    detail: { ruling: "L-TEST-WIDGETS", name: "response:value[].label", stated: ["response:value[].displayName"] },
  });
});

test("a second list ruling on the same list is reported once, as a duplicate", (t) => {
  const build = refused(t, (parts) => {
    parts.rulings.list_names.push(listRuling({ key: ["id"], name: "displayName" }));
    parts.rulings.list_names.push(listRuling({ id: "L-TEST-WIDGETS-AGAIN", key: ["id"], name: null }));
  });
  assert.deepEqual(codes(build), ["list_name_ruling_duplicate"]);
});

test("a list ruling may give a key of several members, in its order, and every member must be in the records", (t) => {
  const { list, source } = built(t, (parts) => {
    widgetRecord(parts).push(text("code"));
    parts.rulings.list_names.push(listRuling({ key: ["workspaceId", "code"], name: "displayName" }));
  });
  assert.deepEqual(list.key, ["response:value[].workspaceId", "response:value[].code"]);
  assert.equal(source.identity, "response:value[].id");
  const build = refused(t, (parts) => parts.rulings.list_names.push(listRuling({ key: ["workspaceId", "code"], name: "displayName" })));
  assert.deepEqual(build.json.detail.find((entry) => entry.code === "list_name_ruling_member_missing").detail, { ruling: "L-TEST-WIDGETS", members: ["code"] });
});

const UNDECIDED = "The fixture's widgets may share a code. Unknown: whether any member is unique within one read. Settles it: read two widgets created with the same code.";

test("a null key says the key is undecided, and its ruling's reason says what is unknown and what would settle it", (t) => {
  const { list, source } = built(t, (parts) => parts.rulings.list_names.push(listRuling({ key: null, name: "displayName", reason: UNDECIDED })));
  assert.equal(list.key, null);
  assert.equal(list.name, "response:value[].displayName");
  assert.equal(source.identity, "response:value[].id");
  const corpus = fixture({ change: (parts) => parts.rulings.list_names.push(listRuling({ key: null, name: "displayName" })) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 2);
  assert.match(build.stderr, /list_key_undecided_reason_missing/u);
});

test("a ruling that states only a name leaves the key to the rules", (t) => {
  const { list } = built(t, (parts) => parts.rulings.list_names.push({ id: "L-TEST-WIDGETS", operation: "fabric/1", records: "response:value[]", name: "displayName", reason: "The fixture names widgets by their display name and leaves the key to the rules." }));
  assert.deepEqual(list.key, ["response:value[].id"]);
});

test("a condition's resource on a list its supplier's file does not describe fails as list_entry_missing", async (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const base = new URL("../derive-value-sources/", import.meta.url);
  const load = (name) => import(new URL(name, base));
  const [{ loadManifest }, { loadCorpus }, { loadRulings }, { derive }, { check }, { loadSourceSpecs }, { MANIFEST_FILE, publishedRulesName }] = await Promise.all(
    ["manifest.mjs", "corpus.mjs", "rulings.mjs", "derive.mjs", "validation.mjs", "source-specs.mjs", "settings.mjs"].map(load));
  const manifest = loadManifest(MANIFEST_FILE);
  const loaded = loadCorpus(corpus.root);
  const rulings = loadRulings(corpus.file("tools", "rulings", "value-source-rulings.json"), manifest.vocabularies.kind);
  const documents = derive(loaded, rulings, loadSourceSpecs(corpus.file("tools", "sources", "authoring"), loaded), publishedRulesName(manifest));
  assert.deepEqual(check(loaded, rulings, documents, manifest), []);
  delete documents.get("fabric/3").lists;
  const failures = check(loaded, rulings, documents, manifest).filter((failure) => failure.code === "list_entry_missing");
  assert.ok(failures.some((failure) => failure.op === "fabric/1" && failure.member === "response:value[].workspaceId" && failure.detail === "fabric/3"), JSON.stringify(failures));
});

const ownKey = (list) => list.conditions.filter((condition) => condition.compare === "identity" && condition.resource.operation === "fabric/1" && condition.resource.records === list.records);

test("an operation's only list with a one-member key offers that member as an identity condition read from the list itself", (t) => {
  const { list } = built(t, () => {});
  assert.deepEqual(list.conditions[0], {
    member: "response:value[].id", compare: "identity",
    resource: {
      operation: "fabric/1", collection: "/v1/workspaces/{workspaceId}/widgets", scope: "caller", records: "response:value[]",
      identity: "response:value[].id", name: list.name, match_on: list.match_on, paging: list.paging, context: workspaceContext, basis: "rule:list-key",
    },
    applied: "after-reading", basis: "rule:list-key",
  });
  assert.equal(ownKey(list).length, 1);
  const renamed = built(t, (parts) => {
    const record = widgetRecord(parts);
    record.splice(record.findIndex((member) => member.name === "id"), 1, { name: "widgetId", type: "string", format: "uuid" });
    parts.rulings.condition_resources.push({ id: "CR-TEST-OWN-WIDGET", member: "widgetId", operations: ["fabric/1"], exclude: true, reason: "The fixture's widgetId is the widget record's own identity, not another resource's." });
    parts.rulings.list_names.push(listRuling({ key: ["widgetId"], name: "displayName" }));
  });
  assert.deepEqual(ownKey(renamed.list).map((condition) => [condition.member, condition.resource.identity]), [["response:value[].widgetId", "response:value[].widgetId"]]);
});

test("a key member that already has a condition keeps it, and a null or composite key gains no condition", (t) => {
  const stated = built(t, (parts) => {
    widgetRecord(parts).push(text("code"));
    parts.rulings.list_names.push(listRuling({ key: ["code"], name: "displayName" }));
  });
  assert.deepEqual(stated.list.conditions.filter((condition) => condition.member === "response:value[].code").map((condition) => condition.compare), ["value"]);
  assert.equal(ownKey(stated.list).length, 0);
  const undecided = built(t, (parts) => parts.rulings.list_names.push(listRuling({ key: null, name: "displayName", reason: UNDECIDED })));
  assert.equal(ownKey(undecided.list).length, 0);
  const composite = built(t, (parts) => {
    widgetRecord(parts).push(text("code"));
    parts.rulings.list_names.push(listRuling({ key: ["workspaceId", "code"], name: "displayName" }));
  });
  assert.equal(ownKey(composite.list).length, 0);
});

test("each of an operation's several lists gains the condition on its own key", (t) => {
  const { read } = built(t, (parts) => {
    withDelete(parts);
    parts.contracts[1].response.variants[0].members.push({ name: "spares", type: "array", items: { type: "object", members: [{ name: "id", type: "string", format: "uuid" }, text("displayName")] } });
    parts.rulings.members.push({ ...memberRuling("M-TEST-DELETE-WIDGET", "fabric/9", { records: "spares" }), reason: "The fixture deletes a spare widget, to give the widgets operation a second list." });
  });
  const lists = read("1").lists;
  assert.deepEqual(lists.map((list) => [list.records, list.key, ownKey(list).length]), [
    ["response:spares[]", ["response:spares[].id"], 1],
    ["response:value[]", ["response:value[].id"], 1],
  ]);
});

test("a record's own ID on a list with no proven key is offered as a value condition and left out of match_on", (t) => {
  const ruling = (extra = {}) => ({ id: "CR-TEST-OWN-ID", member: "id", operations: ["fabric/1"], compare: "value", match: false, reason: "The fixture's widget ID is not proven to be on every record, and is compared as a value.", ...extra });
  const change = (row) => (parts) => {
    parts.rulings.list_names.push(listRuling({ key: null, own_id: ["id"], name: "displayName", reason: "The fixture's widget. Unknown: whether every widget has an ID. Settles it: a read of a widget without one." }));
    parts.rulings.condition_resources.push(row);
  };
  const { list } = built(t, change(ruling()));
  assert.deepEqual(list.conditions.filter((condition) => condition.member === "response:value[].id").map((condition) => [condition.compare, condition.basis]), [["value", "ruling:CR-TEST-OWN-ID"]]);
  assert.ok(!list.match_on.includes("response:value[].id"));
  assert.deepEqual([list.key, list.own_id], [null, ["response:value[].id"]]);
  const keyed = fixture({ change: (parts) => parts.rulings.list_names.push(listRuling({ key: ["id"], own_id: ["id"], name: "displayName" })) });
  t.after(keyed.remove);
  const refusedKey = keyed.run("build");
  assert.match(refusedKey.stdout + refusedKey.stderr, /list_own_id_ruling_invalid/u);
  const invalid = fixture({ change: change(ruling({ compare: undefined, exclude: true })) });
  t.after(invalid.remove);
  const result = invalid.run("build");
  assert.match(result.stdout + result.stderr, /condition_match_ruling_invalid/u);
});
