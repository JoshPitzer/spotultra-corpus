import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { assertClean, fileAt, ignoredPaths } from "../lib/git.mjs";
import { commitAll, git, temporary, write } from "./support/fixture.mjs";

function repository(t) {
  const directory = temporary("update-operations-git-");
  t.after(directory.remove);
  git(directory.directory, ["init", "-q"]);
  write(directory.directory, "a.txt", "a\n");
  return { root: directory.directory, commit: commitAll(directory.directory) };
}

test("accepts a clean tree and refuses any change", (t) => {
  const { root } = repository(t);
  assert.doesNotThrow(() => assertClean(root));
  write(root, "b.txt", "b\n");
  assert.throws(() => assertClean(root), /uncommitted change/);
});

test("refuses a staged rename", (t) => {
  const { root } = repository(t);
  git(root, ["mv", "a.txt", "moved out.txt"]);
  assert.throws(() => assertClean(root), /uncommitted change\(s\), first moved out\.txt/);
});

test("reads a file at a commit and never takes the commit as an option", (t) => {
  const { root, commit } = repository(t);
  assert.equal(fileAt(root, commit, "a.txt"), "a\n");
  const target = path.join(root, "written");
  assert.throws(() => fileAt(root, `--output=${target}`, "a.txt"));
  assert.equal(existsSync(target), false);
  assert.equal(existsSync(`${target}:a.txt`), false);
});

test("lists the paths git ignores, including files inside an ignored folder", (t) => {
  const { root } = repository(t);
  write(root, ".gitignore", "local/\n");
  assert.deepEqual(ignoredPaths(root, ["local/x/y.json", "a.txt", "tracked/new.json"]), ["local/x/y.json"]);
  assert.deepEqual(ignoredPaths(root, []), []);
});
