import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { createFixtureCorpus, editJson, removeFixtureCorpus } from "./support/fixture-corpus.mjs";

const cli = fileURLToPath(new URL("../cli.mjs", import.meta.url));

const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });

function snapshot(root) {
  const entries = [];
  const visit = (relative) => {
    for (const name of readdirSync(path.join(root, relative)).sort()) {
      const child = path.join(relative, name);
      const full = path.join(root, child);
      const stat = statSync(full);
      entries.push([child, stat.mtimeMs, stat.isDirectory() ? "" : readFileSync(full, "utf8")]);
      if (stat.isDirectory()) visit(child);
    }
  };
  visit("");
  return entries;
}

describe("command line", () => {
  let root;
  before(() => {
    root = createFixtureCorpus();
  });
  after(() => removeFixtureCorpus(root));

  it("prints a passing report and exits 0 on a sound corpus", () => {
    const result = run("--corpus", root);
    assert.equal(result.status, 0);
    const report = JSON.parse(result.stdout);
    assert.equal(report.operations, 7);
    assert.equal(report.failures, 0);
    assert.deepEqual(report.detail, []);
    assert.deepEqual(
      report.checks.map((check) => check.name),
      [
        "index",
        "retirement",
        "deprecation",
        "source-specs",
        "source-requirements",
        "routing",
        "file-set",
        "documents",
        "contract-path",
        "contract-controls",
        "names-by-opening",
        "execution-identity",
        "value-directory",
        "enum-refs",
        "enum-usage",
        "enum-mapping",
        "enum-register",
        "enum-deprecated-values",
        "citations",
        "cards",
        "card-agreement",
        "card-path",
        "card-write-flag",
        "retired-statement",
        "retired-references",
      "service-refusals",
      "item-definitions",
        "principal-pointers",
        "identifiers",
      ],
    );
  });

  it("exits 1 with identical output on repeated runs and writes nothing", () => {
    editJson(root, "index.json", (index) => ({ ...index, count: 4 }));
    const before = snapshot(root);
    const first = run("--corpus", root);
    const second = run("--corpus", root);
    assert.equal(first.status, 1);
    assert.equal(first.stdout, second.stdout);
    assert.deepEqual(snapshot(root), before);
    const report = JSON.parse(first.stdout);
    assert.equal(report.failures, report.detail.length);
    assert.deepEqual(Object.keys(report.detail[0]), ["check", "code", "file", "message"]);
  });

  it("exits 2 on an unknown argument or a missing corpus", () => {
    assert.equal(run("--mode", "check").status, 2);
    assert.equal(run("--corpus", path.join(root, "absent")).status, 2);
  });
});
