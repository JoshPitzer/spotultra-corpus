import assert from "node:assert/strict";
import { existsSync, mkdirSync, symlinkSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { cacheDirectory, outputFile, repositoryRoot, toolRoot } from "../lib/locations.mjs";
import { isInside } from "../lib/paths.mjs";
import { withTemporary } from "./helpers.mjs";

function caseVariant(directory) {
  const flipped = directory.replace(/[a-z]/, (letter) => letter.toUpperCase());
  return flipped !== directory && existsSync(flipped) ? flipped : null;
}

test("the cache must be named and must lie outside the repository", async () => {
  await withTemporary((directory) => {
    assert.throws(() => cacheDirectory(undefined), /--cache <dir> is required/);
    assert.throws(() => cacheDirectory(path.join(repositoryRoot, "cache")), /outside this repository/);
    assert.equal(cacheDirectory(path.join(directory, "refresh-cache")), path.join(directory, "refresh-cache"));
  });
});

test("output is a record and is refused anywhere inside the repository", async () => {
  assert.throws(() => outputFile(path.join(repositoryRoot, "index.json")), /Refusing to write/);
  assert.throws(() => outputFile(path.join(repositoryRoot, "fabric", "1", "x.json")), /Refusing to write/);
  assert.throws(() => outputFile(path.join(repositoryRoot, "docs", "report.md")), /must be written outside this repository/);
  assert.throws(() => outputFile(path.join(toolRoot, "baseline", "x.json")), /must be written outside this repository/);
  await withTemporary((directory) => {
    assert.equal(outputFile(path.join(directory, "baseline", "x.json")), path.join(directory, "baseline", "x.json"));
  });
});

test("a path through a symbolic link into the repository is inside it", async () => {
  await withTemporary((directory) => {
    const link = path.join(directory, "link");
    symlinkSync(repositoryRoot, link, "dir");
    assert.throws(() => cacheDirectory(path.join(link, "cache")), /outside this repository/);
    assert.throws(() => outputFile(path.join(link, "index.json")), /Refusing to write/);
    symlinkSync(path.join(repositoryRoot, "fabric"), path.join(directory, "plane"), "dir");
    assert.throws(() => outputFile(path.join(directory, "plane", "x.json")), /Refusing to write/);
    mkdirSync(path.join(directory, "real"));
    assert.ok(outputFile(path.join(directory, "real", "x.json")));
  });
});

test("a path that differs only in letter case is inside the repository on a case-insensitive file system", (t) => {
  const variant = caseVariant(repositoryRoot);
  if (!variant) {
    t.skip("the file system is case-sensitive");
    return;
  }
  assert.throws(() => cacheDirectory(path.join(variant, "cache")), /outside this repository/);
  assert.throws(() => outputFile(path.join(variant, "index.json")), /Refusing to write/);
  assert.throws(() => outputFile(path.join(caseVariant(toolRoot) ?? toolRoot, "baseline", "x.json")), /Refusing to write/);
});

test("a sibling whose name starts with two dots is not outside", async () => {
  await withTemporary((directory) => {
    assert.equal(isInside(directory, path.join(directory, "..cache")), true);
    assert.equal(isInside(directory, path.join(directory, "..", "other")), false);
    assert.equal(isInside(directory, directory), true);
  });
});
