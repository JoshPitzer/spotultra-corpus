import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, symlinkSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { fill } from "../lib/template.mjs";
import { repositoryRoot } from "../lib/config.mjs";
import { createCorpus } from "./support/corpus.mjs";
import { addRequest, widgetScenario } from "./support/scenario.mjs";
import { temporary, write } from "./support/fixture.mjs";

function isolatedCli(t) {
  const tmp = temporary("updater-cli-settings-");
  t.after(tmp.remove);
  const tools = path.join(tmp.directory, "tools");
  const tool = path.join(tools, "update-operations");
  mkdirSync(tool, { recursive: true });
  for (const file of ["config.json", "update.mjs", "lib"]) cpSync(path.join(repositoryRoot, "tools/update-operations", file), path.join(tool, file), { recursive: true });
  for (const folder of ["permissions", "shared", "upstream-refresh"]) symlinkSync(path.join(repositoryRoot, "tools", folder), path.join(tools, folder), "dir");
  const change = (file, apply) => {
    const json = JSON.parse(readFileSync(path.join(tool, file), "utf8"));
    apply(json);
    write(tool, file, json);
  };
  return { tool, tmp, change };
}

test("a configured command, count, diagnostic, status and formatting reach the CLI", (t) => {
  const { tool, tmp, change } = isolatedCli(t);
  change("config.json", (settings) => { settings.corpus.allocateLimit = 3; settings.corpus.defaultAllocation = 2; settings.corpus.reservedIds.fabric = ["227", "241"]; });
  change("lib/cli.json", (cli) => {
    cli.commands.allocate.name = "reserve";
    cli.options.count = "quantity";
    cli.exitCodes.failure = 17;
  });
  change("lib/output.json", (output) => { output.indent = "    "; });
  change("lib/diagnostics.json", (messages) => { messages.invalidCount = "Invalid --{name} up to {limit}: {value}"; });
  const corpus = path.join(tmp.directory, "fixture");
  mkdirSync(corpus);
  createCorpus(corpus);
  const run = (...args) => spawnSync(process.execPath, [path.join(tool, "update.mjs"), "reserve", "--plane", "fabric", "--corpus", corpus, ...args], { encoding: "utf8" });
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).ids, ["242", "243"]);
  assert.match(result.stdout, /\n    "ids"/);
  assert.deepEqual(JSON.parse(run("--quantity", "1").stdout).ids, ["242"]);
  const invalid = run("--quantity", "0");
  assert.equal(invalid.status, 17);
  assert.equal(invalid.stderr, 'update-operations: Invalid --quantity up to 3: "0"\n');
  for (const value of [0, 4, 1.5, [2]]) {
    change("config.json", (settings) => { settings.corpus.defaultAllocation = value; });
    const refused = run();
    assert.equal(refused.status, 17);
    assert.equal(refused.stdout, "");
    assert.equal(refused.stderr, `update-operations: Invalid --quantity up to 3: ${JSON.stringify(value)}\n`);
    assert.deepEqual(JSON.parse(run("--quantity", "3").stdout).ids, ["242", "243", "244"]);
  }

});

test("a configured temporary name is exclusive and unsuccessful staging removes only its own files", async (t) => {
  const tmp = temporary("updater-staging-settings-");
  t.after(tmp.remove);
  const lib = path.join(tmp.directory, "lib");
  cpSync(path.join(repositoryRoot, "tools/update-operations/lib"), lib, { recursive: true });
  const output = JSON.parse(readFileSync(path.join(lib, "output.json"), "utf8"));
  write(lib, "output.json", { ...output, stagedSuffix: ".fixture-stage" });
  const { writeAtomically } = await import(pathToFileURL(path.join(lib, "write/atomic.mjs")).href);
  write(tmp.directory, ".existing.fixture-stage", "held");
  const changes = ["new", "existing"].map((name) => ({ file: path.join(tmp.directory, name), content: "requested", previous: null }));
  assert.throws(() => writeAtomically(changes), { code: "EEXIST" });
  assert.equal(readFileSync(path.join(tmp.directory, ".existing.fixture-stage"), "utf8"), "held");
  assert.equal(existsSync(path.join(tmp.directory, ".new.fixture-stage")), false);
  assert.ok(changes.every(({ file }) => !existsSync(file)));
});

test("updater messages and cards use the shared formatter's placeholder semantics", () => {
  assert.equal(fill("{known} / {unknown} / {hyphen-key}", { known: "$&" }), "$& / {unknown} / {hyphen-key}");
  const values = Object.assign(Object.create({ inherited: "ignored" }), { key: "{other}", count: 2 });
  assert.equal(fill("{key} {inherited} {count} {key}", values), "{other} {inherited} 2 {other}");
});

test("apply and regenerate refusals name the configured options and request sections", (t) => {
  const { tool, tmp, change } = isolatedCli(t);
  const scenario = widgetScenario();
  t.after(scenario.remove);
  change("lib/cli.json", ({ options }) => Object.assign(options, { cache: "mirror", baseCache: "baseline", since: "revision" }));
  change("config.json", ({ request }) => Object.assign(request.sections, { operations: "entries", pin: "holds" }));
  const requestFile = path.join(tmp.directory, "request.json");
  const { operations, ...source } = addRequest(scenario.upstream.commits[0]);
  const entry = { ...operations[0], action: "refresh" };
  const request = { ...source, entries: [entry] };
  const call = (command, ...args) => {
    const result = spawnSync(process.execPath, [path.join(tool, "update.mjs"), command, "--corpus", scenario.root, ...args], { encoding: "utf8" });
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.stdout, "");
    return result.stderr;
  };
  const apply = (value, ...args) => {
    write(tmp.directory, "request.json", value);
    return call("apply", "--request", requestFile, ...args);
  };
  assert.match(apply(request), /--mirror is required/);
  const mirror = ["--mirror", scenario.cache];
  assert.match(apply({ ...request, holds: ["fabric/228"] }, ...mirror), /holds\[0\]: fabric\/228 is also named in entries/);
  assert.match(apply({ ...request, base: request.commit }, ...mirror), /pass --baseline holding that commit/);
  assert.match(apply(request, ...mirror, "--baseline", scenario.cache), /--baseline must not be given/);
  assert.match(apply({ ...request, base: "0".repeat(40) }, ...mirror, "--baseline", scenario.cache), /--baseline holds/);
  assert.match(call("regenerate", "--revision", "0".repeat(40)), /--revision 0+ is not a commit/);
  write(tmp.directory, "request.json", { ...request, base: request.commit });
  const accepted = spawnSync(process.execPath, [path.join(tool, "update.mjs"), "apply", "--corpus", scenario.root, "--request", requestFile, ...mirror, "--baseline", scenario.cache], { encoding: "utf8" });
  assert.equal(accepted.status, 0, accepted.stderr);
  assert.equal(JSON.parse(accepted.stdout).applied, true);
});
