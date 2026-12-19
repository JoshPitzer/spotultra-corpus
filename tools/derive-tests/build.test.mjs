import assert from "node:assert/strict";
import { chmodSync, existsSync, mkdirSync, readFileSync, rmdirSync, symlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { codes, fixture, SCRIPT, snapshot } from "./support/fixture.mjs";

import { verifyOutputPath, writeAll } from "../derive-value-sources/files.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const EXPECTED = JSON.parse(readFileSync(path.join(HERE, "expected.json"), "utf8"));
const RULES = readFileSync(path.resolve(path.dirname(SCRIPT), "..", "planning/value-source-rules.json"), "utf8");

test("derives the expected documents from a minimal corpus", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const dump = corpus.run("dump", "--out", corpus.file("fixture.dump.json"));
  assert.equal(dump.status, 0, dump.stderr);
  assert.deepEqual(dump.json, { dumped: 4, failures: 0 });
  assert.deepEqual(JSON.parse(readFileSync(corpus.file("fixture.dump.json"), "utf8")), EXPECTED);
});

test("build writes every derived file, check then passes, and a repeat build writes nothing", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const first = corpus.run("build");
  assert.equal(first.status, 0, first.stderr);
  assert.deepEqual(first.json, { operations: 4, written: 5, failures: 0 });
  for (const id of ["1", "2", "3", "4"]) {
    assert.deepEqual(JSON.parse(readFileSync(corpus.derived(id), "utf8")), EXPECTED[`fabric/${id}`]);
  }
  assert.equal(readFileSync(corpus.file("planning/value-source-rules.json"), "utf8"), RULES);
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout);
  assert.deepEqual(check.json, { operations: 4, failures: 0, detail: [] });
  const again = corpus.run("build");
  assert.equal(again.status, 0);
  assert.equal(again.json.written, 0);
});

test("check writes nothing, whether files are missing or stale", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const before = snapshot(corpus.root);
  const missing = corpus.run("check");
  assert.equal(missing.status, 1);
  assert.ok(codes(missing).includes("rules_file_stale"));
  assert.equal(codes(missing).filter((code) => code === "file_missing").length, 4);
  assert.deepEqual(snapshot(corpus.root), before);
  assert.equal(corpus.run("build").status, 0);
  writeFileSync(corpus.derived("2"), `${readFileSync(corpus.derived("2"), "utf8")} `);
  const built = snapshot(corpus.root);
  const stale = corpus.run("check");
  assert.equal(stale.status, 1);
  assert.deepEqual(stale.json.detail, [{ op: "fabric/2", member: null, code: "file_stale" }]);
  assert.deepEqual(snapshot(corpus.root), built);
});

test("build refuses to write anything while a check fails", (t) => {
  const corpus = fixture({
    change: (parts) => {
      parts.rulings.choices[0].operations = ["fabric/9"];
    },
  });
  t.after(corpus.remove);
  const before = snapshot(corpus.root);
  const build = corpus.run("build");
  assert.equal(build.status, 1);
  assert.equal(build.json.written, 0);
  assert.deepEqual(codes(build), ["ruling_unused"]);
  assert.deepEqual(snapshot(corpus.root), before);
});

test("a build that fails part-way leaves every file as it was and no temporary file", { skip: process.getuid?.() === 0 }, (t) => {
  const corpus = fixture();
  const locked = path.dirname(corpus.derived("4"));
  t.after(() => {
    chmodSync(locked, 0o755);
    corpus.remove();
  });
  assert.equal(corpus.run("build").status, 0);
  for (const file of [corpus.file("planning/value-source-rules.json"), corpus.derived("1"), corpus.derived("4")]) {
    writeFileSync(file, `${readFileSync(file, "utf8")} `);
  }
  const before = snapshot(corpus.root);
  chmodSync(locked, 0o555);
  const build = corpus.run("build");
  chmodSync(locked, 0o755);
  assert.equal(build.status, 2);
  assert.match(build.stderr, /EACCES|EPERM/);
  assert.deepEqual(snapshot(corpus.root), before);
  const repaired = corpus.run("build");
  assert.equal(repaired.json.written, 3);
  assert.equal(corpus.run("check").status, 0);
});

test("a failed publish rolls back new directories and files, restores old bytes, and can retry", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const old = corpus.file("existing.json");
  const first = corpus.file("new", "nested", "first.json");
  const last = corpus.file("blocked.json");
  writeFileSync(old, "before");
  mkdirSync(last);
  const changes = [
    { file: old, before: "before", bytes: "after" },
    { file: first, bytes: "first" },
    { file: last, bytes: "last" },
  ];
  const before = snapshot(corpus.root);
  assert.throws(() => writeAll(changes));
  assert.deepEqual(snapshot(corpus.root), before);
  assert.equal(existsSync(corpus.file("new")), false);
  assert.ok(existsSync(last));
  rmdirSync(last);
  writeAll(changes);
  assert.deepEqual(changes.map(({ file }) => readFileSync(file, "utf8")), ["after", "first", "last"]);
});

test("output path inspection refuses redirected destinations before creating or writing files", (t) => {
  const corpus = fixture();
  t.after(corpus.remove);
  const input = corpus.file("fabric", "1", "operation-contract");
  const alias = corpus.file("generated");
  symlinkSync(input, alias, "dir");
  assert.throws(() => verifyOutputPath(corpus.root, path.join(alias, "new", "values.json")), /output_path_redirected/);
  assert.equal(existsSync(path.join(input, "new")), false);
  assert.throws(() => verifyOutputPath(corpus.root, path.join(corpus.root, "..", "outside.json")), /output_path_outside_corpus/);
});
