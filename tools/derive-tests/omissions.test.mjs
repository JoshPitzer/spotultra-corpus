import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { test } from "node:test";
import { bundleOf, codes, fixture, reviewedFor, snapshot } from "./support/fixture.mjs";

const SIZE = "body:size";
const FRAME_SIZE = "body:frame.size";
const RECURSIVE = "query_parameters:recursive";
const widget = (parts) => parts.spec.definitions.CreateWidgetRequest.properties;
const listParameters = (parts) => parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters;
const derived = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));
const statementOf = (corpus, id, member) => derived(corpus, id).members.find((record) => record.member === member).if_omitted;
const EMPTY = "rule:omission-evidence-empty";

const omission = (stated, extra = {}) => ({
  id: "OM-TEST-SIZE",
  operations: ["fabric/4"],
  member: SIZE,
  if_omitted: { value: "Small" },
  evidence: "Defaults to Small.",
  reviewed: reviewedFor("fabric/4", stated),
  reason: "The fixture's size description states the size the service applies when none is sent.",
  ...extra,
});

const both = (...changes) => (parts) => { for (const change of changes) change(parts); };
const sizeSays = (description) => (parts) => { widget(parts).size.description = description; };
const withOmission = (description, extra) => both(sizeSays(description), (parts) => { parts.rulings.omissions.push(omission({ description }, extra)); });
const ruled = (stated, extra) => (parts) => { parts.rulings.omissions.push(omission(stated, extra)); };
const silent = (extra = {}) => ({ if_omitted: { documented: false }, evidence: undefined, ...extra });

const createWidget = (parts) => parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].post;
const sizeValues = (small) => (parts) => {
  Object.assign(widget(parts).size, { enum: ["Small", "Large"], "x-ms-enum": { name: "WidgetSize", values: [{ value: "Small", description: small }, { value: "Large", description: "A large widget." }] } });
};
const operationSays = (description) => (parts) => { createWidget(parts).description = description; };
const cardSays = (text) => (parts) => { parts.cards[4] = `---\nplane: Fabric\nspotultra_id: "4"\ndocument: evidence\n---\n\n# Fabric 4 — Create Widget\n\n${text}\n`; };
const framed = (parts) => {
  parts.contracts[4].body.members.push({ name: "frame", type: "object", members: [{ name: "size", type: "string" }] });
  widget(parts).frame = { type: "object", properties: { size: { type: "string" } } };
};
const unreviewed = (build) => build.json.detail.filter((entry) => entry.code === "omission_unreviewed").map((entry) => ({ member: entry.member, ...entry.detail }));
const stale = (build) => build.json.detail.filter((entry) => entry.code === "omission_review_stale").map((entry) => ({ op: entry.op, member: entry.member, ...entry.detail }));
const digestOf = (stated) => reviewedFor("fabric/4", stated)["fabric/4"];

function built(t, change) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.equal(corpus.run("check").status, 0);
  return corpus;
}

function failing(t, change, code) {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1, build.stdout);
  assert.ok(codes(build).includes(code), build.stdout);
  assert.equal(existsSync(corpus.derived("4")), false);
  return build;
}

test("an optional input with no text about it in any source states nothing documented, and a required input states nothing", (t) => {
  const corpus = built(t);
  assert.deepEqual(statementOf(corpus, "4", SIZE), { documented: false, basis: EMPTY });
  assert.deepEqual(statementOf(corpus, "4", "body:enabled"), { documented: false, basis: EMPTY });
  assert.equal(statementOf(corpus, "4", "body:displayName"), undefined);
  assert.equal(statementOf(corpus, "1", "path_parameters:workspaceId"), undefined);
});

test("a machine-readable default in the source spec is the value, with the keyword as evidence", (t) => {
  const corpus = built(t, (parts) => { widget(parts).enabled.default = false; });
  assert.deepEqual(statementOf(corpus, "4", "body:enabled"), { value: false, basis: "rule:source-default", evidence: "\"default\": false" });
});

test("a default that does not fit the input's type or allowed values fails", (t) => {
  failing(t, (parts) => { widget(parts).enabled.default = "yes"; }, "omission_value_invalid");
  failing(t, (parts) => { widget(parts).size.default = "Medium"; }, "omission_value_invalid");
});

test("any text about an input fails until a ruling reviews it, whatever words it uses", (t) => {
  for (const description of ["The widget size.", "Pick Small or Large.", "The widget size. Defaults to Small.", "Leave it empty to keep the size."]) {
    const build = failing(t, sizeSays(description), "omission_unreviewed");
    const bundle = bundleOf({ description });
    assert.deepEqual(unreviewed(build), [{ member: SIZE, digest: digestOf({ description }), bundle }]);
  }
});

test("the descriptions of the input's values, with their values, are text about it", (t) => {
  const build = failing(t, sizeValues("A small widget."), "omission_unreviewed");
  const stated = { enum_values: [{ value: "Small", description: "A small widget." }, { value: "Large", description: "A large widget." }] };
  assert.deepEqual(unreviewed(build), [{ member: SIZE, digest: digestOf(stated), bundle: bundleOf(stated) }]);
});

test("every sentence of the operation description and of the evidence card that names the input is text about it", (t) => {
  const described = failing(t, operationSays("Creates a widget.\n\n> The `size` is fixed. Always send it."), "omission_unreviewed");
  assert.deepEqual(unreviewed(described).map((entry) => [entry.member, entry.bundle]), [[SIZE, bundleOf({ operation_sentences: ["> The `size` is fixed."] })]]);
  const carded = failing(t, cardSays("Request body: `displayName` (required).\n`size` is optional and\nchosen by the caller."), "omission_unreviewed");
  assert.deepEqual(unreviewed(carded).map((entry) => [entry.member, entry.bundle]), [[SIZE, bundleOf({ card_sentences: ["`size` is optional and\nchosen by the caller."] })]]);
});

test("a name in another letter case, a shared leaf name and a name of an enclosing member each name the input", (t) => {
  const cased = failing(t, cardSays("The SIZE is fixed."), "omission_unreviewed");
  assert.deepEqual(unreviewed(cased).map((entry) => entry.member), [SIZE]);
  const shared = failing(t, both(framed, cardSays("`size` is fixed.")), "omission_unreviewed");
  assert.deepEqual(unreviewed(shared).map((entry) => entry.member), [SIZE, FRAME_SIZE]);
  const qualified = failing(t, both(framed, cardSays("`frame.size` is fixed.")), "omission_unreviewed");
  assert.deepEqual(unreviewed(qualified).map((entry) => entry.member), [FRAME_SIZE]);
  const enclosing = failing(t, both(framed, operationSays("Creates a widget. If the Frame is left out, the widget has none.")), "omission_unreviewed");
  assert.deepEqual(unreviewed(enclosing).map((entry) => [entry.member, entry.bundle]), [[FRAME_SIZE, bundleOf({ operation_sentences: ["If the Frame is left out, the widget has none."] })]]);
  const described = failing(t, both(framed, (parts) => { widget(parts).frame.description = "The frame. If omitted, the widget has none."; }), "omission_unreviewed");
  assert.deepEqual(unreviewed(described).map((entry) => [entry.member, entry.bundle]), [[FRAME_SIZE, bundleOf({ enclosing_descriptions: [{ member: "body:frame", description: "The frame. If omitted, the widget has none." }] })]]);
});

test("a sentence that names no optional input, a quoted message and a locator leave the input with no text about it", (t) => {
  const corpus = built(t, both(
    operationSays("Creates a widget. Settings left out take their default values. If `displayName` is omitted, the request fails."),
    cardSays("A widget at `layout.size` defaults to `Small`. The `defaultSize` setting of the workspace (`definitions.size.default`) applies. The service answers `Size is invalid`."),
  ));
  assert.deepEqual(statementOf(corpus, "4", SIZE), { documented: false, basis: EMPTY });
  assert.deepEqual(statementOf(corpus, "4", "body:enabled"), { documented: false, basis: EMPTY });
});

test("the digest an unreviewed input reports is the one a ruling records to settle it", (t) => {
  const corpus = fixture({ change: sizeSays("The widget size.") });
  t.after(corpus.remove);
  const [{ digest }] = unreviewed(corpus.run("build"));
  const settled = built(t, both(sizeSays("The widget size."), (parts) => {
    parts.rulings.omissions.push(omission({}, silent({ reviewed: { "fabric/4": digest } })));
  }));
  assert.deepEqual(statementOf(settled, "4", SIZE), { documented: false, basis: "ruling:OM-TEST-SIZE" });
});

test("a ruling states a value, another input, an effect or that nothing is documented", (t) => {
  const valued = built(t, withOmission("The widget size. Defaults to Small."));
  assert.deepEqual(statementOf(valued, "4", SIZE), { value: "Small", basis: "ruling:OM-TEST-SIZE", evidence: "Defaults to Small." });
  const inherited = built(t, withOmission("The widget size. Defaults to the size its name implies.", { if_omitted: { from: "body:displayName" }, evidence: "Defaults to the size its name implies." }));
  assert.deepEqual(statementOf(inherited, "4", SIZE), { from: "body:displayName", basis: "ruling:OM-TEST-SIZE", evidence: "Defaults to the size its name implies." });
  const effect = built(t, withOmission("The widget size. If not set, the widget takes the workspace size.", { if_omitted: { effect: "The widget takes the size of its workspace." }, evidence: "If not set, the widget takes the workspace size." }));
  assert.deepEqual(statementOf(effect, "4", SIZE), { effect: "The widget takes the size of its workspace.", basis: "ruling:OM-TEST-SIZE", evidence: "If not set, the widget takes the workspace size." });
  const quoted = built(t, withOmission("The widget size, shown in the default view.", { if_omitted: { documented: false }, evidence: "shown in the default view" }));
  assert.deepEqual(statementOf(quoted, "4", SIZE), { documented: false, basis: "ruling:OM-TEST-SIZE" });
  const unquoted = built(t, withOmission("The widget size.", silent()));
  assert.deepEqual(statementOf(unquoted, "4", SIZE), { documented: false, basis: "ruling:OM-TEST-SIZE" });
});

test("a ruling no longer settles an input once any text about it changes", (t) => {
  const values = (small) => ({ enum_values: [{ value: "Small", description: small }, { value: "Large", description: "A large widget." }] });
  const frame = (sentence) => ({ card_sentences: [sentence] });
  const cases = [
    [sizeSays("The widget size in pixels."), ruled({ description: "The widget size." }, silent()), { description: "The widget size in pixels." }, SIZE],
    [sizeValues("A smaller widget."), ruled(values("A small widget."), silent()), values("A smaller widget."), SIZE],
    [operationSays("Creates a widget. Creates a widget of any `size`."), ruled({ operation_sentences: ["Creates a widget of the given `size`."] }, silent()), { operation_sentences: ["Creates a widget of any `size`."] }, SIZE],
    [both(framed, cardSays("The `frame` is drawn inside the widget.")), ruled(frame("The `frame` is drawn around the widget."), silent({ member: FRAME_SIZE })), frame("The `frame` is drawn inside the widget."), FRAME_SIZE],
    [both(sizeSays("The widget size."), cardSays("The SIZE is chosen by the service.")), ruled({ description: "The widget size." }, silent()), { description: "The widget size.", card_sentences: ["The SIZE is chosen by the service."] }, SIZE],
  ];
  for (const [text, ruling, now, member] of cases) {
    const build = failing(t, both(text, ruling), "omission_review_stale");
    assert.deepEqual(build.json.detail.map((entry) => entry.code), ["omission_review_stale"]);
    assert.deepEqual(stale(build).map((entry) => [entry.member, entry.basis, entry.now]), [[member, "ruling:OM-TEST-SIZE", digestOf(now)]]);
  }
  const unrecorded = failing(t, withOmission("The widget size. Defaults to Small.", { reviewed: {} }), "omission_review_stale");
  assert.deepEqual(stale(unrecorded).map((entry) => entry.recorded), [null]);
});

test("a ruling whose quote is not in the description, whose value does not fit, or whose other input is missing fails", (t) => {
  failing(t, both(sizeSays("The widget size. Defaults to Large."), ruled({ description: "The widget size. Defaults to Large." })), "omission_evidence_not_found");
  failing(t, withOmission("The widget size. Defaults to Medium.", { if_omitted: { value: "Medium" }, evidence: "Defaults to Medium." }), "omission_value_invalid");
  failing(t, withOmission("The widget size. Defaults to the colour.", { if_omitted: { from: "body:colour" }, evidence: "Defaults to the colour." }), "omission_from_invalid");
  failing(t, withOmission("The widget size. Defaults to itself.", { if_omitted: { from: SIZE }, evidence: "Defaults to itself." }), "omission_from_invalid");
  failing(t, withOmission("The widget size.", { if_omitted: { documented: false }, evidence: "Defaults to Small." }), "omission_evidence_not_found");
});

test("a ruling for a required input or a missing operation fails, and one applied nowhere is unused", (t) => {
  failing(t, withOmission("The widget size.", { member: "body:displayName", evidence: "The widget display name." }), "omission_ruling_member_invalid");
  const elsewhere = failing(t, withOmission("The widget size.", { operations: ["fabric/99"], reviewed: {} }), "omission_ruling_member_invalid");
  assert.ok(codes(elsewhere).includes("ruling_unused"), elsewhere.stdout);
});

test("refuses a malformed or repeated omission ruling before deriving", (t) => {
  const malformed = [
    { if_omitted: { value: "Small", effect: "The widget is small." } },
    { if_omitted: {} },
    { if_omitted: { documented: true } },
    { if_omitted: { effect: "The widget is small. It is also blue." } },
    { if_omitted: { from: "" } },
    { evidence: undefined },
    { if_omitted: { effect: "The widget is small." }, evidence: undefined },
    { if_omitted: { from: "body:displayName" }, evidence: undefined },
    { if_omitted: { documented: false }, evidence: "" },
    { operations: [] },
    { operations: ["fabric/4", "fabric/4"] },
    { member: undefined },
    { reviewed: undefined },
    { reviewed: ["fabric/4"] },
    { reviewed: { "fabric/4": "not-a-digest" } },
    { reviewed: { "fabric/4": digestOf({}).toUpperCase() } },
    { reviewed: { "fabric/5": digestOf({}) } },
  ];
  for (const extra of malformed) {
    const corpus = fixture({ change: withOmission("The widget size. Defaults to Small.", extra) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 2, JSON.stringify(extra));
    assert.match(result.stderr, /omission_ruling_invalid/);
  }
  const repeated = fixture({ change: both(withOmission("The widget size. Defaults to Small."), ruled({ description: "The widget size. Defaults to Small." }, { id: "OM-TEST-SIZE-AGAIN" })) });
  t.after(repeated.remove);
  const result = repeated.run("build");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /omission_ruling_duplicate/);
});

test("an optional input the source spec does not declare fails as not located", (t) => {
  failing(t, (parts) => { parts.contracts[4].body.members.push({ name: "colour", type: "string" }); }, "omission_not_located");
});

test("a ruling may quote a value description, the operation description, the evidence card or an enclosing member's description", (t) => {
  for (const [change, stated, evidence, member] of [
    [sizeValues("The size a widget gets by default."), { enum_values: [{ value: "Small", description: "The size a widget gets by default." }, { value: "Large", description: "A large widget." }] }, "The size a widget gets by default.", SIZE],
    [operationSays("Creates a widget. If `size` is omitted, the widget is small."), { operation_sentences: ["If `size` is omitted, the widget is small."] }, "If `size` is omitted, the widget is small.", SIZE],
    [cardSays("`size` is optional and defaults to\n'Small' when not passed."), { card_sentences: ["`size` is optional and defaults to\n'Small' when not passed."] }, "`size` is optional and defaults to 'Small' when not passed.", SIZE],
    [both(framed, (parts) => { widget(parts).frame.description = "The frame. Its size defaults to Small."; }), { enclosing_descriptions: [{ member: "body:frame", description: "The frame. Its size defaults to Small." }] }, "Its size defaults to Small.", FRAME_SIZE],
  ]) {
    const corpus = built(t, both(change, ruled(stated, { evidence, member })));
    assert.deepEqual(statementOf(corpus, "4", member), { value: "Small", basis: "ruling:OM-TEST-SIZE", evidence });
  }
});

test("a ruling whose quote is in none of the input's sources fails", (t) => {
  const stated = {
    enum_values: [{ value: "Small", description: "The size a widget gets by default." }, { value: "Large", description: "A large widget." }],
    operation_sentences: ["If `size` is omitted, the widget is small."],
    card_sentences: ["`size` defaults to `Small`."],
  };
  const build = failing(t, both(
    sizeValues("The size a widget gets by default."),
    operationSays("Creates a widget. If `size` is omitted, the widget is small."),
    cardSays("`size` defaults to `Small`."),
    ruled(stated, { evidence: "Defaults to Large." }),
  ), "omission_evidence_not_found");
  assert.deepEqual(build.json.detail.map((entry) => [entry.member, entry.code]), [[SIZE, "omission_evidence_not_found"]]);
});

test("refuses a live operation without its evidence card before deriving", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  rmSync(corpus.file("fabric", "4", "evidence.md"));
  const result = corpus.run("build");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /evidence\.md/);
  assert.equal(existsSync(corpus.derived("4")), false);
});

const RECURSIVE_TEXT = "Lists nested widgets too. The default value is true.";

const reachRuling = (extra = {}) => ({
  id: "LR-TEST-RECURSIVE", query_inputs: ["recursive", "rootFolder"], input: RECURSIVE, default: true,
  whole_list: "Leave recursive and rootFolder unset to list every widget.",
  evidence: "The default value is true.",
  reviewed: reviewedFor("fabric/1", { description: RECURSIVE_TEXT }),
  reason: "The fixture's recursive description states its default.", ...extra,
});

const recursive = (required) => ({ name: "recursive", type: "boolean", required });
const rootFolder = { name: "rootFolder", type: "string" };
const recursiveParameter = (required) => ({ in: "query", name: "recursive", type: "boolean", required, description: RECURSIVE_TEXT });
const rootFolderParameter = { in: "query", name: "rootFolder", type: "string" };

function withReach({ required = false, folders = true, ruling = {} } = {}) {
  return (parts) => {
    parts.contracts[1].query_parameters = { members: [recursive(required), ...(folders ? [rootFolder] : [])] };
    listParameters(parts).push(recursiveParameter(required), ...(folders ? [rootFolderParameter] : []));
    parts.rulings.list_reach.push(reachRuling(ruling));
  };
}

const dumped = (corpus) => {
  const result = corpus.run("dump", "--out", corpus.file("fixture.dump.json"));
  return { result, documents: JSON.parse(readFileSync(corpus.file("fixture.dump.json"), "utf8")) };
};

test("the digests mode prints the digest each ruling should record, and changes no file", (t) => {
  const corpus = fixture({ change: both(sizeSays("The widget size in pixels."), ruled({ description: "The widget size." }), withReach()) });
  t.after(corpus.remove);
  const before = snapshot(corpus.root);
  const result = corpus.run("digests");
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.json, {
    omissions: { "OM-TEST-SIZE": { "fabric/4": digestOf({ description: "The widget size in pixels." }) } },
    list_reach: { "LR-TEST-RECURSIVE": reviewedFor("fabric/1", { description: RECURSIVE_TEXT }) },
  });
  assert.deepEqual(snapshot(corpus.root), before);
});

test("a reach ruling gives the input it names its value when omitted, quoted from the source", (t) => {
  const corpus = built(t, withReach());
  assert.equal(derived(corpus, "1").lists[0].reach[0].basis, "ruling:LR-TEST-RECURSIVE");
  assert.deepEqual(statementOf(corpus, "1", RECURSIVE), { value: true, basis: "ruling:LR-TEST-RECURSIVE", evidence: "The default value is true." });
  assert.deepEqual(statementOf(corpus, "1", "query_parameters:rootFolder"), { documented: false, basis: EMPTY });
});

test("a reach ruling records the text it reviewed for each operation it settles, and only for those", (t) => {
  const build = failing(t, both(withReach(), (parts) => { listParameters(parts).at(-2).description = "Lists nested widgets too. The default value is false."; }), "omission_review_stale");
  assert.deepEqual(stale(build).map((entry) => [entry.op, entry.member, entry.basis, entry.recorded]), [["fabric/1", RECURSIVE, "ruling:LR-TEST-RECURSIVE", reviewedFor("fabric/1", { description: RECURSIVE_TEXT })["fabric/1"]]]);
  const elsewhere = failing(t, withReach({ ruling: { reviewed: { ...reviewedFor("fabric/1", { description: RECURSIVE_TEXT }), "fabric/2": digestOf({}) } } }), "omission_review_stale");
  assert.deepEqual(stale(elsewhere).map((entry) => [entry.op, entry.member, entry.now]), [["fabric/2", RECURSIVE, null]]);
  const corpus = fixture({ change: withReach({ ruling: { reviewed: { "fabric/1": "x" } } }) });
  t.after(corpus.remove);
  const refused = corpus.run("build");
  assert.equal(refused.status, 2);
  assert.match(refused.stderr, /reach_ruling_invalid/);
});

test("a reach ruling never reaches an input the contract requires", (t) => {
  const corpus = fixture({ change: withReach({ required: true }) });
  t.after(corpus.remove);
  const { result, documents } = dumped(corpus);
  assert.equal(result.status, 1);
  assert.equal(documents["fabric/1"].lists[0].reach, undefined);
  assert.equal(documents["fabric/1"].members.find((record) => record.member === RECURSIVE).if_omitted, undefined);
  assert.ok(codes(corpus.run("check")).includes("ruling_unused"));
});

test("a reach whose whole-list text names an input the list does not take fails", (t) => {
  const corpus = fixture({ change(parts) {
    withReach({ folders: false, ruling: { query_inputs: ["recursive"] } })(parts);
    parts.contracts[3].query_parameters = { members: [rootFolder] };
    parts.spec.paths["/v1/workspaces"].get.parameters.push(rootFolderParameter);
  } });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  const failure = build.json.detail.find((entry) => entry.code === "reach_whole_list_input_missing");
  assert.deepEqual(failure, { op: "fabric/1", member: RECURSIVE, code: "reach_whole_list_input_missing", detail: ["rootFolder"] });
});

test("the check refuses a missing, misplaced or misattributed statement and a reach on a required input", async (t) => {
  const corpus = fixture({ change: (parts) => { widget(parts).enabled.default = false; } });
  t.after(corpus.remove);
  const base = new URL("../derive-value-sources/", import.meta.url);
  const load = (name) => import(new URL(name, base));
  const [{ loadManifest }, { loadCorpus }, { loadRulings }, { derive }, { check }, { loadSourceSpecs }, { MANIFEST_FILE, publishedRulesName }] = await Promise.all(
    ["manifest.mjs", "corpus.mjs", "rulings.mjs", "derive.mjs", "validation.mjs", "source-specs.mjs", "settings.mjs"].map(load));
  const manifest = loadManifest(MANIFEST_FILE);
  const loaded = loadCorpus(corpus.root);
  const failures = (change) => {
    const rulings = loadRulings(corpus.file("tools", "rulings", "value-source-rulings.json"), manifest.vocabularies.kind);
    const documents = derive(loaded, rulings, loadSourceSpecs(corpus.file("tools", "sources", "authoring"), loaded), publishedRulesName(manifest));
    const record = (id, member) => documents.get(id).members.find((entry) => entry.member === member);
    change(record, documents);
    return check(loaded, rulings, documents, manifest).map((failure) => `${failure.op} ${failure.member} ${failure.code}`);
  };
  assert.deepEqual(failures(() => {}), []);
  assert.deepEqual(failures((record) => { delete record("fabric/4", SIZE).if_omitted; }), [`fabric/4 ${SIZE} omission_missing`]);
  assert.deepEqual(failures((record) => { record("fabric/4", "body:displayName").if_omitted = { documented: false, basis: EMPTY }; }), ["fabric/4 body:displayName omission_on_required"]);
  assert.deepEqual(failures((record) => { record("fabric/4", SIZE).if_omitted.basis = "rule:source-default"; }), [`fabric/4 ${SIZE} omission_basis_invalid`]);
  assert.deepEqual(failures((record) => { delete record("fabric/4", "body:enabled").if_omitted.evidence; }), ["fabric/4 body:enabled omission_basis_invalid", "fabric/4 body:enabled omission_evidence_invalid"]);
  assert.deepEqual(failures((record) => { record("fabric/4", SIZE).if_omitted.evidence = "\"default\": false"; }), [`fabric/4 ${SIZE} omission_evidence_invalid`]);
  assert.deepEqual(failures((record, documents) => {
    documents.get("fabric/1").lists[0].reach = [{ input: "path_parameters:workspaceId", default: true, default_basis: "prose", whole_list: "Every widget.", evidence: "The workspace ID.", basis: "ruling:LR-NONE" }];
  }), ["fabric/1 path_parameters:workspaceId reach_input_required"]);
});
