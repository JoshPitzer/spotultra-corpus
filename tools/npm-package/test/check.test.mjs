import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { readJson } from "../../update-operations/lib/files.mjs";
import { check } from "../check.mjs";
import { settings } from "../config.mjs";

const { corpus } = loadConfig();
const cli = fileURLToPath(new URL("../cli.mjs", import.meta.url));
const committed = readJson(path.join(repositoryRoot, settings.manifest));
const planes = Object.keys(readJson(path.join(repositoryRoot, corpus.index)).ids);

function fixture(t, { change = () => {}, extraPlanes = [] } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), "npm-package-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const entry of committed.files) mkdirSync(path.join(root, entry), { recursive: true });
  rmSync(path.join(root, corpus.index), { recursive: true });
  writeFileSync(path.join(root, corpus.index), JSON.stringify({ ids: Object.fromEntries([...planes, ...extraPlanes].map((plane) => [plane, {}])) }));
  const manifest = structuredClone(committed);
  change(manifest);
  writeFileSync(path.join(root, settings.manifest), JSON.stringify(manifest));
  return root;
}

test("the committed package holds", () => {
  assert.deepEqual(check(repositoryRoot).problems, []);
});

test("a plane the package leaves out is reported", (t) => {
  assert.deepEqual(check(fixture(t, { extraPlanes: ["new-plane"] })).problems, ["files leaves out new-plane, which installed copies need"]);
});

for (const [name, change, problems] of [
  ["another name", (manifest) => { manifest.name = "other"; }, [`name is other, not ${settings.name}`]],
  ["a version that is not a release", (manifest) => { manifest.version = "0.1"; }, ["version 0.1 is not a release version such as 0.1.0"]],
  ["a peer dependency", (manifest) => { manifest.peerDependencies = { "spotultra-mcp": "*" }; }, ["peerDependencies is set, but the corpus depends on nothing"]],
  ["an engine requirement", (manifest) => { manifest.engines = { node: "26.x" }; }, ["engines is set, but the corpus depends on nothing"]],
  ["content left out", (manifest) => { manifest.files = manifest.files.filter((entry) => entry !== corpus.queryLanguages && entry !== "servers/microsoft"); }, [`files leaves out ${corpus.serviceErrors}, which installed copies need`, `files leaves out ${corpus.queryLanguages}, which installed copies need`, "files leaves out servers/microsoft, which installed copies need"]],
  ["content nobody reads", (manifest) => { manifest.files.push("tools"); }, ["files names tools, which installed copies do not need", "files names tools, which does not exist"]],
]) {
  test(`${name} is reported`, (t) => {
    assert.deepEqual(check(fixture(t, { change })).problems, problems);
  });
}

test("the command line exits 0 when the package holds, 1 on a problem and 2 on unknown arguments", (t) => {
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" }).status;
  assert.equal(run(settings.cli.corpusOption, fixture(t)), 0);
  assert.equal(run(settings.cli.corpusOption, fixture(t, { change: (manifest) => { manifest.name = "other"; } })), 1);
  assert.equal(run("--other"), 2);
});
