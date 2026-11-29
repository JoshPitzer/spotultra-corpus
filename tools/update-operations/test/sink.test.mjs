import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, symlinkSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { codeUnitCompare } from "../lib/order.mjs";
import { writeAtomically } from "../lib/write/atomic.mjs";
import { createSink } from "../lib/write/sink.mjs";
import { temporary, write } from "./support/fixture.mjs";

function repository(t) {
  const directory = temporary("update-operations-sink-");
  t.after(directory.remove);
  const root = path.join(directory.directory, "repository");
  execFileSync("git", ["init", "-q", root]);
  write(root, ".gitignore", "local/\n");
  write(root, "kept.json", { a: 1 });
  return { root, outside: path.join(directory.directory, "outside") };
}

function listing(directory, prefix = "") {
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.name !== ".git")
    .flatMap((entry) => [`${prefix}${entry.name}`, ...(entry.isDirectory() ? listing(path.join(directory, entry.name), `${prefix}${entry.name}/`) : [])])
    .sort(codeUnitCompare);
}

test("writes only the files whose content changes and reports them", (t) => {
  const { root } = repository(t);
  const sink = createSink(root);
  sink.json(path.join(root, "kept.json"), { a: 1 });
  sink.json(path.join(root, "new/deep/file.json"), { b: 2 });
  assert.equal(sink.read(path.join(root, "new/deep/file.json")), '{\n  "b": 2\n}\n');
  assert.deepEqual(sink.flush(), [path.join(root, "new/deep/file.json")]);
  assert.equal(readFileSync(path.join(root, "new/deep/file.json"), "utf8"), '{\n  "b": 2\n}\n');
  assert.ok(!listing(root).some((name) => name.includes("staged")));
});

test("refuses a path outside the repository, through a symbolic link, in .git or in an ignored folder", (t) => {
  const { root, outside } = repository(t);
  mkdirSync(outside);
  symlinkSync(outside, path.join(root, "link"));
  for (const [file, pattern] of [
    [path.join(root, "..", "escaped.json"), /resolves outside/],
    [path.join(root, "link", "file.json"), /resolves outside/],
    [path.join(root, ".git", "hooks", "pre-commit"), /inside the git directory/],
    [path.join(root, "local", "record.json"), /git-ignored local folder/],
  ]) {
    const sink = createSink(root);
    sink.text(path.join(root, "fine.json"), "{}\n");
    sink.text(file, "{}\n");
    assert.throws(() => sink.flush(), pattern);
    assert.equal(existsSync(path.join(root, "fine.json")), false);
  }
  assert.deepEqual(readdirSync(outside), []);
  assert.equal(existsSync(path.join(root, "local")), false);
});

test("restores every file and removes new ones when a rename fails part way", (t) => {
  const { root } = repository(t);
  write(root, "blocker/inside.txt", "x");
  const changes = [
    { file: path.join(root, "a/new.json"), content: "new\n", previous: null },
    { file: path.join(root, "kept.json"), content: "changed\n", previous: readFileSync(path.join(root, "kept.json"), "utf8") },
    { file: path.join(root, "blocker"), content: "cannot replace a directory\n", previous: null },
  ];
  const before = listing(root);
  const kept = readFileSync(path.join(root, "kept.json"), "utf8");
  assert.throws(() => writeAtomically(changes));
  assert.equal(readFileSync(path.join(root, "kept.json"), "utf8"), kept);
  assert.deepEqual(listing(root), before);
});

test("removes staged files and new folders when staging fails", (t) => {
  const { root } = repository(t);
  const before = listing(root);
  const changes = [
    { file: path.join(root, "b/c/new.json"), content: "new\n", previous: null },
    { file: path.join(root, "kept.json/child.json"), content: "x\n", previous: null },
  ];
  assert.throws(() => writeAtomically(changes));
  assert.deepEqual(listing(root), before);
});

test("writes a set of files that all succeed", (t) => {
  const { root } = repository(t);
  writeAtomically([
    { file: path.join(root, "kept.json"), content: "changed\n", previous: "{}" },
    { file: path.join(root, "d/new.json"), content: "new\n", previous: null },
  ]);
  assert.equal(readFileSync(path.join(root, "kept.json"), "utf8"), "changed\n");
  assert.equal(readFileSync(path.join(root, "d/new.json"), "utf8"), "new\n");
  assert.ok(!listing(root).some((name) => name.includes("staged")));
});

test("removes a file it is told to remove, and reports nothing for one already absent", (t) => {
  const { root } = repository(t);
  write(root, "gone.json", { c: 3 });
  const sink = createSink(root);
  sink.remove(path.join(root, "gone.json"));
  sink.remove(path.join(root, "never.json"));
  assert.equal(sink.read(path.join(root, "gone.json")), null);
  assert.deepEqual(sink.flush(), [path.join(root, "gone.json")]);
  assert.equal(existsSync(path.join(root, "gone.json")), false);
});

test("puts back a removed file when a later rename fails", (t) => {
  const { root } = repository(t);
  write(root, "blocker/inside.txt", "x");
  write(root, "gone.json", { c: 3 });
  const gone = readFileSync(path.join(root, "gone.json"), "utf8");
  const before = listing(root);
  assert.throws(() => writeAtomically([
    { file: path.join(root, "gone.json"), content: null, previous: gone },
    { file: path.join(root, "blocker"), content: "cannot replace a directory\n", previous: null },
  ]));
  assert.equal(readFileSync(path.join(root, "gone.json"), "utf8"), gone);
  assert.deepEqual(listing(root), before);
});
