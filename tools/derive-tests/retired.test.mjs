import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { codes, fixture, HOST, retirement, snapshot } from "./support/fixture.mjs";

const widgetHandOver = {
  id: "H-WIDGET-CREATED",
  collection: `${HOST}|/v1/workspaces/{}/widgets`,
  parameter: "widgetId",
  handed_over_by: [{ operation: "fabric/4", returns: "response:id" }],
  reason: "The fixture states that creating a widget returns the new widget's id.",
};

test("derives nothing for a retired operation and offers it as no producer", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.retired["4"] = retirement("fabric/1");
      parts.rulings.choices = [];
    },
  });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout);
  assert.deepEqual(build.json, { operations: 3, written: 4, failures: 0 });
  assert.equal(existsSync(corpus.derived("4")), false);
  const widget = JSON.parse(readFileSync(corpus.derived("2"), "utf8")).members[1];
  assert.equal(widget.source.operation, "fabric/1");
  assert.equal(widget.source.handed_over_by, undefined);
  assert.deepEqual(corpus.run("check").json, { operations: 3, failures: 0, detail: [] });
});

test("refuses a value-source file of a retired operation, and build writes nothing", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  assert.equal(corpus.run("build").status, 0);
  const index = JSON.parse(readFileSync(corpus.file("index.json"), "utf8"));
  index.ids.fabric["3"].retired = retirement("fabric/1");
  writeFileSync(corpus.file("index.json"), `${JSON.stringify(index, null, 2)}\n`);
  const before = snapshot(corpus.root);
  const check = corpus.run("check");
  assert.equal(check.status, 1);
  assert.ok(check.json.detail.some((failure) => failure.op === "fabric/3" && failure.code === "retired_value_source_present"));
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.equal(build.json.written, 0);
  assert.ok(codes(build).includes("retired_value_source_present"));
  assert.deepEqual(snapshot(corpus.root), before);
});

test("fails when a live operation's document names a retired operation", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.retired["4"] = retirement("fabric/1");
      parts.rulings.choices = [];
      parts.rulings.handovers.push(widgetHandOver);
    },
  });
  t.after(corpus.remove);
  const check = corpus.run("check");
  assert.equal(check.status, 1);
  assert.deepEqual(check.json.detail.find((failure) => failure.code === "retired_operation_named"), {
    op: "fabric/2", member: null, code: "retired_operation_named", detail: { at: "members[1].source.handed_over_by[0].operation", operation: "fabric/4" },
  });
});

test("names no retired operation when the same ruling names a live producer", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.rulings.handovers.push(widgetHandOver);
    },
  });
  t.after(corpus.remove);
  const report = corpus.run("report");
  assert.equal(report.json.failures, 0, JSON.stringify(report.json.failure_sample));
});

test("refuses an index whose retired marker is not an object", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.retired["4"] = "2026-01-01";
    },
  });
  t.after(corpus.remove);
  const check = corpus.run("check");
  assert.equal(check.status, 2);
  assert.match(check.stderr, /index_retired_invalid: "fabric\/4"/);
});
