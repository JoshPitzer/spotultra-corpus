import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { cpSync, existsSync, linkSync, symlinkSync, mkdirSync, renameSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { codes, fixture, HOST, run, snapshot, SPEC, undocumented } from "./support/fixture.mjs";
import { generatorFixture } from "./support/generator.mjs";

function refused(t, change, mode = "check") {
  const corpus = fixture({ change });
  t.after(corpus.remove);
  return corpus.run(mode);
}

const failureOf = (result, code) => (result.json?.detail ?? []).find((failure) => failure.code === code);

test("refuses a ruling that publishes an unknown vocabulary value", (t) => {
  const result = refused(t, (parts) => {
    parts.rulings.choices[0].applies = "sometimes";
  });
  assert.equal(result.status, 1);
  assert.deepEqual(failureOf(result, "shape_vocabulary_unknown"), {
    op: "fabric/4", member: null, code: "shape_vocabulary_unknown", detail: { at: "choices[0].applies", vocabulary: "applies", value: "sometimes" },
  });
});

test("refuses a person ruling with an unknown named form", (t) => {
  const result = refused(t, (parts) => {
    parts.rulings.members.push({ id: "M-WIDGET-NAME", operation: "fabric/4", member: "body:displayName", kind: "person", form: { evidence: "The name is written as a date.", named: "martian-date" }, reason: "The fixture gives the widget name a form no version records." });
  });
  assert.equal(result.status, 1);
  assert.deepEqual(failureOf(result, "shape_vocabulary_unknown").detail, { at: "members[1].form.named", vocabulary: "form_named", value: "martian-date" });
});

test("refuses a named form whose sample the input's contract does not take, and takes one it does", (t) => {
  const named = (form, constraint) => refused(t, (parts) => {
    Object.assign(parts.contracts[4].body.members[0], constraint);
    parts.rulings.members.push({ id: "M-WIDGET-NAME", operation: "fabric/4", member: "body:displayName", kind: "person", form: { evidence: "The fixture states the form of the name.", named: form }, reason: "The fixture gives the widget name a form its contract may refuse." });
  });
  const duration = { pattern: "^\\d+:\\d{2}:\\d{2}:\\d{2}$" };
  const short = "time-of-day-hh:mm";
  for (const constraint of [duration, { max_length: 4 }, { min_length: 6 }, { format: "date-time" }, { type: "integer" }, { type: "array", items: { type: "string", ...duration } }]) {
    assert.deepEqual(failureOf(named(short, constraint), "form_sample_refused"), { op: "fabric/4", member: "body:displayName", code: "form_sample_refused", detail: { named: short, sample: "07:30" } }, JSON.stringify(constraint));
  }
  assert.equal(failureOf(named("duration-d:hh:mm:ss", duration), "form_sample_refused"), undefined);
  assert.equal(failureOf(named("utc-YYYY-MM-DDTHH:mm:ssZ", { format: "date-time" }), "form_sample_refused"), undefined);
});

test("publishes the values an input takes alone, and refuses one it does not have, an empty list and another kind", (t) => {
  const alone = (change) => refused(t, (parts) => {
    parts.rulings.members.push({ id: "M-WIDGET-ALONE", operation: "fabric/4", member: "body:enabled", kind: "fixed_values", source: { values: [false, true] }, alone: [false], reason: "The fixture states that a widget is switched off alone.", ...change });
  });
  assert.equal(failureOf(alone({ alone: ["off"] }), "alone_value_unknown").detail, "off");
  assert.equal(failureOf(alone({}), "alone_value_unknown"), undefined);
  for (const change of [{ alone: [] }, { alone: [false, false] }, { kind: "option", source: undefined }]) assert.match(alone(change).stderr, /alone_ruling_invalid/, JSON.stringify(change));
});

test("refuses a named form of the vocabulary that has no sample", (t) => {
  const corpus = fixture({ change: (parts) => {
    parts.rulings.members.push({ id: "M-WIDGET-NAME", operation: "fabric/4", member: "body:displayName", kind: "person", form: { evidence: "The fixture states the form of the name.", named: "time-of-day-hh:mm" }, reason: "The fixture gives the widget name a form without a sample." });
  } });
  t.after(corpus.remove);
  const { script, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  delete config.forms.samples["time-of-day-hh:mm"];
  writeFileSync(configFile, JSON.stringify(config));
  const result = run(script, corpus.root, "check");
  assert.equal(failureOf(result, "form_sample_missing").detail, "time-of-day-hh:mm");
});

test("refuses a ruling that adds a key to a published object, and build writes nothing", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.rulings.members.push({ id: "M-WIDGET-SIZE", operation: "fabric/4", member: "body:size", kind: "fixed_values", source: { enum_ref: 1, preferred: "Small" }, reason: "The fixture carries a key the published shape does not have." });
    },
  });
  t.after(corpus.remove);
  const before = snapshot(corpus.root);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.equal(build.json.written, 0);
  assert.deepEqual(failureOf(build, "shape_key_unknown"), { op: "fabric/4", member: "body:size", code: "shape_key_unknown", detail: { at: "members[2].source", key: "preferred" } });
  assert.deepEqual(snapshot(corpus.root), before);
});

test("refuses rules text or a shape that differs from the manifest", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const { file, script } = generatorFixture(t);
  const manifestFile = file("derive-value-sources.manifest.json");
  const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
  writeFileSync(manifestFile, JSON.stringify({ ...manifest, rules_sha256: "0".repeat(64) }));
  const digest = run(script, corpus.root, "dump", "--out", corpus.file("fixture.dump.json"));
  assert.equal(digest.status, 1);
  const changed = run(script, corpus.root, "report").json.failure_sample.find((failure) => failure.code === "rules_text_changed");
  assert.match(changed.detail.message, /record its new digest/);
  assert.equal(changed.detail.recorded, "0".repeat(64));
  assert.equal(changed.detail.now, manifest.rules_sha256);
  const narrower = { ...manifest, vocabularies: { ...manifest.vocabularies, choose: ["exactly_one", "at_least_one"] } };
  writeFileSync(manifestFile, JSON.stringify(narrower));
  const vocabulary = run(script, corpus.root, "report");
  assert.deepEqual(vocabulary.json.failure_sample.map((failure) => failure.code), ["shape_vocabulary_unknown"]);
});

test("refuses an indexed operation whose source spec is missing or does not contain it", (t) => {
  const missing = fixture();
  t.after(missing.remove);
  rmSync(missing.file(SPEC));
  const gone = missing.run("build");
  assert.equal(gone.status, 2);
  assert.match(gone.stderr, /source_specs_incomplete: .*"operation":"fabric\/1","spec":"tools\/sources\/authoring\/widgets\/actions\/widgets.json","problem":"spec_file_missing"/);
  const unannotated = refused(t, (parts) => {
    delete parts.spec.paths["/v1/workspaces/{workspaceId}/widgets/{widgetId}"].get["x-spotultra-spotultra-id"];
  });
  assert.equal(unannotated.status, 2);
  assert.match(unannotated.stderr, /source_specs_incomplete: \[\{"operation":"fabric\/2",.*"problem":"spec_operation_missing"\}\]/);
});

test("refuses a rulings file with an unknown or missing group", (t) => {
  const unknown = refused(t, (parts) => {
    parts.rulings.choice = parts.rulings.choices;
    delete parts.rulings.choices;
  });
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /rulings_key_unknown: \["choice"\]/);
  const missing = refused(t, (parts) => {
    delete parts.rulings.list_reach;
  });
  assert.match(missing.stderr, /rulings_group_missing: \["list_reach"\]/);
  const flags = refused(t, (parts) => {
    parts.rulings.names.push({ id: "N-TEST-GLOBAL", section: "query_parameters", pattern: "^x$", flags: "gi", kind: "option", reason: "The fixture uses a flag that makes matching depend on order." });
  });
  assert.match(flags.stderr, /ruling_flags_invalid/);
});

test("refuses a hand-over whose returns is not in its producer's response", (t) => {
  const result = refused(t, (parts) => {
    parts.rulings.handovers.push({ id: "H-WIDGET-MISSING", collection: `${HOST}|/v1/workspaces/{}/widgets`, parameter: "widgetId", handed_over_by: [{ operation: "fabric/4", returns: "response:widgetKey" }], reason: "The fixture names a member the producer's response does not have." });
  });
  assert.equal(result.status, 1);
  assert.deepEqual(failureOf(result, "handover_returns_missing"), {
    op: "fabric/2", member: "path_parameters:widgetId", code: "handover_returns_missing", detail: { operation: "fabric/4", returns: "response:widgetKey" },
  });
});

test("refuses contract keys and member shapes the derivation does not read", (t) => {
  const result = refused(t, (parts) => {
    parts.contracts[4].form_parameters = { members: [{ name: "secret", type: "string", required: true }] };
    parts.contracts[4].body.members[0].one_of = [{ name: "alias", type: "string" }];
    parts.contracts[4].body.members[1].members = [{ name: "hidden", type: "string", required: true }];
  });
  assert.equal(result.status, 1);
  assert.deepEqual(result.json.detail.filter((failure) => failure.code.startsWith("contract_")), [
    { op: "fabric/4", member: null, code: "contract_key_unknown", detail: { at: "", key: "form_parameters" } },
    { op: "fabric/4", member: null, code: "contract_key_unknown", detail: { at: "body.members[0](displayName)", key: "one_of" } },
    { op: "fabric/4", member: null, code: "contract_member_shape_unreadable", detail: { at: "body.members[1](size)", problem: "members_outside_object" } },
  ]);
});

test("reads a request member marked deprecated, at any depth, and derives the same value sources as without the mark", (t) => {
  const tags = { name: "tags", type: "array", required: false, items: { type: "object", members: [{ name: "label", type: "string", required: true }] } };
  const declare = (parts) => { parts.spec.definitions.CreateWidgetRequest.properties.tags = { type: "array", items: { type: "object", properties: { label: { type: "string" } } } }; };
  const plain = fixture({ change: (parts) => { parts.contracts[4].body.members.push(structuredClone(tags)); declare(parts); } });
  t.after(plain.remove);
  assert.equal(plain.run("build").status, 0);
  const marked = fixture({ change: (parts) => {
    const deprecated = { reason: "The fixture's service ignores this member.", replacements: [{ plane: "Fabric", spotultra_id: "2" }] };
    const nested = structuredClone(tags);
    nested.items.members[0].deprecated = deprecated;
    parts.contracts[4].body.members[1].deprecated = deprecated;
    parts.contracts[4].body.members.push(nested);
    declare(parts);
  } });
  t.after(marked.remove);
  const build = marked.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const output = (corpus) => readFileSync(corpus.derived("4"), "utf8");
  assert.equal(output(marked), output(plain));
  assert.equal(marked.run("check").status, 0);
});

test("refuses repeated flags, --out outside dump and a dump into the corpus content", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const repeated = corpus.run("check", "--mode", "report");
  assert.equal(repeated.status, 2);
  assert.match(repeated.stderr, /argument_repeated: "--mode"/);
  const out = corpus.run("check", "--out", corpus.file("fixture.dump.json"));
  assert.match(out.stderr, /argument_not_for_mode/);
  const before = snapshot(corpus.root);
  for (const target of [corpus.file("index.json"), corpus.file("fabric", "fixture.dump.json"), corpus.file("enum", "fixture.dump.json")]) {
    const dump = corpus.run("dump", "--out", target);
    assert.equal(dump.status, 2);
    assert.match(dump.stderr, /out_inside_corpus/);
  }
  assert.deepEqual(snapshot(corpus.root), before);
});

test("refuses index keys that are not a plane folder and a numeric id", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const index = JSON.parse(readFileSync(corpus.file("index.json"), "utf8"));
  writeFileSync(corpus.file("index.json"), JSON.stringify({ ...index, ids: { ...index.ids, "../tools": {} } }));
  assert.match(corpus.run("check").stderr, /index_plane_invalid: "\.\.\/tools"/);
  writeFileSync(corpus.file("index.json"), JSON.stringify({ ...index, ids: { fabric: { ...index.ids.fabric, "../1": index.ids.fabric["1"] } } }));
  assert.match(corpus.run("check").stderr, /index_id_invalid/);
});

test("every mode refuses unreadable inputs and invalid policy before writing", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const { file, script, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  const instructions = file("derive-value-sources", "client-instructions.json");
  const dump = file("dump.json");
  const before = snapshot(corpus.root);
  function checkRefusal() {
    for (const mode of ["check", "report", "dump", "build"]) {
      const result = run(script, corpus.root, mode, ...(mode === "dump" ? ["--out", dump] : []));
      assert.equal(result.status, 2, mode);
      assert.equal(result.stdout, "");
      assert.ok(result.stderr.length > 0);
      assert.equal(existsSync(dump), false);
      assert.deepEqual(snapshot(corpus.root), before);
    }
  }
  for (const input of [instructions, configFile]) {
    const original = readFileSync(input);
    rmSync(input);
    checkRefusal();
    writeFileSync(input, "{");
    checkRefusal();
    writeFileSync(input, original);
  }
  writeFileSync(configFile, JSON.stringify({ ...config, array_cardinality_evidence_limit: 0 }));
  checkRefusal();
  for (const minimum of [0, -1, 1.5, "20", null]) {
    writeFileSync(configFile, JSON.stringify({ ...config, minimum_ruling_reason_length: minimum }));
    checkRefusal();
  }
  for (const evidence of [{ max_length: 2, suffix: "..." }, { max_length: 1.5, suffix: "." }, { max_length: 3, suffix: null }]) {
    writeFileSync(configFile, JSON.stringify({ ...config, forms: { ...config.forms, evidence } }));
    checkRefusal();
  }
});

test("sample limits preserve total failures in every reporting mode", (t) => {
  const corpus = fixture({ change(parts) {
    for (let i = 0; i < 201; i++) parts.contracts[1][`unknown${i}`] = true;
  } });
  t.after(corpus.remove);
  const { script, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  for (const [report, detail] of [[40, 200], [0, 1]]) {
    if (report === 0) writeFileSync(configFile, JSON.stringify({ ...config, failure_samples: { report, detail } }));
    for (const mode of ["report", "check", "build"]) {
      const result = run(script, corpus.root, mode);
      assert.equal(result.status, mode === "report" ? 0 : 1);
      assert.ok(result.json.failures >= 201);
      if (mode === "report") assert.equal(result.json.failure_sample.length, report);
      else assert.equal(result.json.detail.length, detail);
    }
  }
});

test("a suffix equal to the evidence cap fills the truncated evidence", async (t) => {
  const { file, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  config.forms.evidence = { max_length: 3, suffix: "..." };
  writeFileSync(configFile, JSON.stringify(config));
  const { completePersons } = await import(pathToFileURL(file("derive-value-sources", "forms.mjs")));
  const input = { section: "query_parameters", name: "time", leaf: "time", member: "query_parameters:time", descriptor: { type: "string" } };
  const row = { member: input.member, kind: "person" };
  completePersons({ operation: { parameters: [{ in: "query", name: "time", description: "The hh:mm format is used." }] } }, [input], [row]);
  assert.equal(row.form.evidence, "...");
});

test("build and check use the same offset pair for lists, their consumers and input ownership", (t) => {
  const { script, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  const defaults = ["$top", "$skip"];
  const custom = ["takeRows", "startAt"];
  for (const substituted of [false, true]) {
    const [top, skip] = substituted ? custom : defaults;
    const former = substituted ? defaults : custom;
    const cursor = substituted ? "resumeKey" : "NextMarker";
    const otherCursor = substituted ? "NextMarker" : "resumeKey";
    if (substituted) {
      config.pagination = { offset: { top, skip }, next_token_members: [cursor] };
      writeFileSync(configFile, JSON.stringify(config));
    }
    const offset = { by: "offset", top: `query_parameters:${top}`, skip: `query_parameters:${skip}`, page_size: 17 };
    const firstPage = { by: "first-page-only", next: `response:${cursor}` };
    for (const [names, token, expected] of [
      [[top, skip, ...former], cursor, offset],
      [former, otherCursor, { by: "none" }],
      [[top], cursor, firstPage],
      [[skip], otherCursor, { by: "none" }],
      [[], cursor, firstPage],
    ]) {
      const corpus = fixture({ change(parts) {
        const contract = parts.contracts[1];
        const variant = contract.response.variants[0];
        delete variant.pagination;
        variant.members.push({ name: token, type: "string" });
        contract.query_parameters = { members: names.map((name) => ({ name, type: "integer", ...(name === top ? { maximum: 17 } : {}) })) };
        const spec = parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get;
        spec.parameters.push(...names.map((name) => ({ name, in: "query", type: "integer" })));
      } });
      t.after(corpus.remove);
      for (const mode of ["build", "check"]) {
        const result = run(script, corpus.root, mode);
        assert.equal(result.status, 0, result.stdout + result.stderr);
      }
      const list = JSON.parse(readFileSync(corpus.derived("1"), "utf8"));
      const consumer = JSON.parse(readFileSync(corpus.derived("2"), "utf8"));
      assert.deepEqual(list.lists[0].paging, expected);
      assert.deepEqual(consumer.members.find((row) => row.member === "path_parameters:widgetId").source.paging, expected);
      const inputs = list.members.filter((row) => row.member.startsWith("query_parameters:"));
      assert.deepEqual(inputs.map((row) => row.member), names.map((name) => `query_parameters:${name}`));
      for (const row of inputs) {
        if (row.member === expected.top || row.member === expected.skip) {
          assert.equal(row.kind, "runtime");
          assert.deepEqual(row.source, { handled_by: "offset-paging" });
          assert.equal(row.basis, "rule:offset-paging");
        } else {
          assert.equal(row.kind, "person");
          assert.equal(row.source, undefined);
          assert.equal(row.basis, "rule:free-value");
        }
      }
    }
  }
});

test("array cardinality uses the full description and publishes evidence up to the configured length", (t) => {
  const { script, configFile } = generatorFixture(t);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  for (const [limit, length] of [[300, 299], [300, 300], [300, 301], [12, 301], [310, 310]]) {
    if (limit !== 300) writeFileSync(configFile, JSON.stringify({ ...config, array_cardinality_evidence_limit: limit }));
    const phrase = " up to 17 elements";
    const expected = "Widgets ".padEnd(length - phrase.length, "x") + phrase;
    const description = expected.replace("Widgets ", "Widgets \n  ");
    const corpus = fixture({ change(parts) {
      const body = parts.contracts[4].body;
      const properties = parts.spec.definitions.CreateWidgetRequest.properties;
      body.members.push({ name: "widgetIds", type: "array", items: { type: "string", format: "uuid" } });
      properties.widgetIds = { type: "array", items: { type: "string" }, description };
      body.members.push({ name: "targets", type: "array", items: { type: "object", members: [{ name: "widgetId", type: "string", format: "uuid" }] } });
      properties.targets = { type: "array", items: { type: "object", properties: { widgetId: { type: "string" } } }, description };
      parts.rulings.omissions.push(
        undocumented("OM-TEST-WIDGET-IDS", "fabric/4", "body:widgetIds", { description }),
        undocumented("OM-TEST-TARGETS", "fabric/4", "body:targets[].widgetId", { enclosing_descriptions: [{ member: "body:targets", description }] }),
      );
    } });
    t.after(corpus.remove);
    for (const mode of ["build", "check"]) {
      const result = run(script, corpus.root, mode);
      assert.equal(result.status, 0, result.stdout + result.stderr);
    }
    const { members } = JSON.parse(readFileSync(corpus.derived("4"), "utf8"));
    for (const member of ["body:widgetIds", "body:targets[].widgetId"]) {
      const { many } = members.find((row) => row.member === member);
      assert.equal(many.max_items, 17);
      assert.equal(many.max_items_basis, "evidence");
      assert.equal(many.max_items_evidence, expected.slice(0, limit));
    }
  }
});

test("ruling reasons use the configured minimum in UTF-16 code units", (t) => {
  const { script, configFile } = generatorFixture(t);
  const settings = JSON.parse(readFileSync(configFile, "utf8"));
  for (const minimum of [20, 7]) {
    if (minimum !== 20) writeFileSync(configFile, JSON.stringify({ ...settings, minimum_ruling_reason_length: minimum }));
    for (const length of [minimum - 1, minimum, minimum + 1]) {
      const corpus = fixture({ change({ rulings }) { rulings.choices[0].reason = "🧭".padEnd(length); } });
      t.after(corpus.remove);
      const result = run(script, corpus.root, "build");
      if (length < minimum) {
        assert.equal(result.status, 2);
        assert.match(result.stderr, /ruling_reason_missing.*CH-WIDGET-SHAPE/);
        assert.ok(!existsSync(corpus.derived("4")));
      } else {
        assert.equal(result.status, 0, result.stderr + result.stdout);
        assert.equal(run(script, corpus.root, "check").status, 0);
      }
    }
  }
});

test("release twins and their query inputs follow the same configured switches", (t) => {
  const { file, script } = generatorFixture(t);
  const settingsFile = file("upstream-refresh", "config.json");
  const settings = JSON.parse(readFileSync(settingsFile, "utf8"));
  for (const [names, marker, active] of [
    [["beta", "preview"], "PrEvIeW", true],
    [["canary", "trial"], "TrIaL", true],
    [["canary", "trial"], "trialx", false],
    [["canary", "trial"], "preview", false],
  ]) {
    writeFileSync(settingsFile, JSON.stringify({ ...settings, release: { switches: names } }));
    const fields = ["beta", "preview", "canary", "trial", "TRIAL"];
    const corpus = fixture({ change({ contracts, spec }) {
      const released = contracts[2];
      released.query_parameters = { members: fields.map((name) => ({ name, type: "boolean" })) };
      spec.paths[released.path].get.parameters.push(...fields.map((name) => ({ in: "query", name, type: "boolean" })));
      contracts[5] = { ...released, spotultra_id: "5", operation: `Widget (${marker}) detail` };
      spec.paths[released.path + "?variant"] = { get: { ...spec.paths[released.path].get, "x-spotultra-spotultra-id": "5" } };
    } });
    t.after(corpus.remove);
    const build = run(script, corpus.root, "build");
    assert.equal(build.status, 0, build.stderr + build.stdout);
    for (const id of ["2", "5"]) {
      const { members } = JSON.parse(readFileSync(corpus.derived(id), "utf8"));
      for (const name of fields) {
        const record = members.find((entry) => entry.member === `query_parameters:${name}`);
        if (active && names.includes(name)) {
          assert.equal(record.basis, "rule:variant-flag");
          assert.deepEqual(record.source, { fixed_value: id === "5" });
        } else {
          assert.equal(record.basis, "rule:boolean");
          assert.deepEqual(record.source, { values: [false, true] });
        }
      }
    }
    assert.equal(run(script, corpus.root, "check").status, 0);
    for (const input of [settingsFile, file("upstream-refresh", "lib", "config", "release.mjs")]) {
      const guarded = run(script, corpus.root, "dump", "--out", input);
      assert.equal(guarded.status, 2);
      assert.match(guarded.stderr, /out_inside_corpus/);
    }
  }
});

test("relocated corpus layout and annotations drive real reads, writes, checks and dump guards", async (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const { file, script } = generatorFixture(t);
  const layoutFile = file("shared", "corpus-layout", "config.json");
  const layout = JSON.parse(readFileSync(layoutFile, "utf8"));
  const original = layout.paths;
  const paths = { ...original, index: "catalog/index.json", authoring: "spec-inputs",
    enumDirectory: "values", enumRegister: "registry/enumerations.md", enumFiles: { ...original.enumFiles, definition: "definition.json" },
    contract: "source/contract.json", valueSource: "published/value.json" };
  const annotations = { id: "x-local-id", plane: "x-local-plane" };
  writeFileSync(layoutFile, JSON.stringify({ paths, annotations }));
  const move = (from, to) => {
    mkdirSync(path.dirname(to), { recursive: true });
    renameSync(from, to);
  };
  const index = JSON.parse(readFileSync(corpus.file(original.index), "utf8"));
  for (const [id, entry] of Object.entries(index.ids.fabric)) {
    entry.path = entry.path.replace(original.authoring, paths.authoring);
    move(corpus.file("fabric", id, original.contract), corpus.file("fabric", id, paths.contract));
    assert.equal(existsSync(path.dirname(corpus.file("fabric", id, paths.valueSource))), false);
  }
  const spec = JSON.parse(readFileSync(corpus.file(SPEC), "utf8"));
  for (const route of Object.values(spec.paths)) for (const op of Object.values(route)) {
    for (const key of ["id", "plane"]) {
      op[annotations[key]] = op[layout.annotations[key]];
      delete op[layout.annotations[key]];
    }
  }
  move(corpus.file(original.index), corpus.file(paths.index));
  writeFileSync(corpus.file(paths.index), JSON.stringify(index));
  const specFile = corpus.file(SPEC.replace(original.authoring, paths.authoring));
  move(corpus.file(SPEC), specFile);
  writeFileSync(specFile, JSON.stringify(spec));
  move(corpus.file(original.enumDirectory, "1", original.enumFiles.definition), corpus.file(paths.enumDirectory, "1", paths.enumFiles.definition));
  const execute = (mode, extra = []) => spawnSync(process.execPath, [script, "--mode", mode, "--corpus", corpus.root,
    "--sources", corpus.file(paths.authoring), "--rulings", corpus.file("tools/rulings/value-source-rulings.json"), ...extra], { encoding: "utf8" });
  const manifestFile = file("derive-value-sources.manifest.json");
  const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
  const rulesName = "published-rules.json";
  manifest.vocabularies.rules_file = [rulesName];
  writeFileSync(manifestFile, JSON.stringify(manifest));
  for (const mode of ["build", "check"]) {
    const result = execute(mode);
    assert.equal(result.status, 0, result.stderr + result.stdout);
  }
  assert.equal(JSON.parse(execute("build").stdout).written, 0);
  assert.equal(existsSync(corpus.file("value-source-rules.json")), false);
  assert.ok(existsSync(corpus.file(rulesName)));
  assert.equal(existsSync(corpus.derived("1")), false);
  for (const id of Object.keys(index.ids.fabric)) {
    const document = JSON.parse(readFileSync(corpus.file("fabric", id, paths.valueSource)));
    assert.equal(document.spotultra_id, id);
    assert.equal(document.rules, rulesName);
  }
  const { loadCorpus } = await import(pathToFileURL(file("derive-value-sources", "corpus.mjs")));
  const loadedCorpus = loadCorpus(corpus.root);
  const { refuseOutInsideCorpus } = await import(pathToFileURL(file("derive-value-sources", "files.mjs")));
  const args = { corpus: corpus.root, sources: corpus.file(paths.authoring), rulings: corpus.file("tools/rulings/value-source-rulings.json") };
  const configured = JSON.parse(readFileSync(file("derive-value-sources.config.json"))).planes;
  const absentPlane = Object.values(configured).find((plane) => !Object.hasOwn(index.ids, plane));
  assert.ok(absentPlane);
  for (const out of [layoutFile, specFile, corpus.file(paths.index), corpus.file(paths.enumDirectory, "1", paths.enumFiles.definition),
    corpus.file(paths.enumRegister), corpus.file(absentPlane, "1", paths.contract), corpus.file("fabric", "1", paths.valueSource), corpus.file(rulesName)]) {
    assert.throws(() => refuseOutInsideCorpus({ ...args, out }, loadedCorpus), /out_inside_corpus/);
  }
});

test("publication preflight rejects maintained input aliases in check mode before deriving", async (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const { script, file, configFile } = generatorFixture(t);
  const manifestFile = file("derive-value-sources.manifest.json");
  const manifest = JSON.parse(readFileSync(manifestFile));
  const rulesName = "fixture-rules.json";
  manifest.vocabularies.rules_file = [rulesName];
  writeFileSync(manifestFile, JSON.stringify(manifest));

  const rulings = corpus.file("tools/rulings/value-source-rulings.json");
  const rulesOutput = corpus.file(rulesName);
  cpSync(rulings, rulesOutput);
  const linked = corpus.file("linked-input.json");
  const symlink = corpus.file("symlink-input.json");
  linkSync(rulesOutput, linked);
  symlinkSync(rulesOutput, symlink);
  const memberOutput = corpus.derived("1");
  cpSync(rulings, memberOutput);
  const original = snapshot(corpus.root);
  const args = ["--corpus", corpus.root, "--sources", corpus.file("tools/sources/authoring")];
  function check(extra) {
    const result = spawnSync(process.execPath, [script, "--mode", "check", ...args, ...extra], { encoding: "utf8" });
    assert.equal(result.status, 2, result.stdout + result.stderr);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /publication_path_overlap/);
    assert.deepEqual(snapshot(corpus.root), original);
  }
  for (const input of [rulesOutput, linked, symlink, memberOutput]) check(["--rulings", input]);

  const config = JSON.parse(readFileSync(configFile));
  config.corpus_inputs.rulings = path.relative(path.dirname(path.dirname(script)), rulesOutput);
  writeFileSync(configFile, JSON.stringify(config));
  check([]);

  const { verifyPublicationPaths } = await import(pathToFileURL(file("derive-value-sources", "publication-paths.mjs")));
  const { loadCorpus } = await import(pathToFileURL(file("derive-value-sources", "corpus.mjs")));
  const state = loadCorpus(corpus.root);
  const inputArgs = { corpus: corpus.root, sources: corpus.file("tools/sources/authoring"), rulings };
  for (const input of [rulings, corpus.file("fabric/1/operation-contract"), corpus.file("tools/sources/authoring/subtree/output.json")]) {
    const changed = new Map(state.live);
    changed.set("fabric/1", { ...changed.get("fabric/1"), outputFile: input });
    assert.throws(() => verifyPublicationPaths(inputArgs, { ...state, live: changed }, rulesName), /publication_path_overlap/);
  }
  const dumpAlias = corpus.file("external-dump.json");
  linkSync(rulings, dumpAlias);
  assert.throws(() => verifyPublicationPaths({ ...inputArgs, out: dumpAlias }, state, rulesName), /out_inside_corpus/);
  rmSync(dumpAlias);
  assert.deepEqual(snapshot(corpus.root), original);

  rmSync(symlink);
  rmSync(linked);
  rmSync(rulesOutput);
  rmSync(memberOutput);
  config.corpus_inputs.rulings = path.relative(path.dirname(path.dirname(script)), rulings);
  writeFileSync(configFile, JSON.stringify(config));
  for (const [mode, written] of [["build", 5], ["check", undefined], ["build", 0]]) {
    const result = spawnSync(process.execPath, [script, "--mode", mode, ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const summary = JSON.parse(result.stdout);
    assert.equal(summary.failures, 0);
    assert.equal(summary.written, written);
  }
});
