import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkSchedules } from "../schedules.mjs";

const { corpus } = loadConfig();
const contract = n => join("power-bi", String(n), corpus.contract);
const source = n => join("power-bi", String(n), corpus.valueSource);
const definition = n => join(corpus.enumDirectory, String(n), corpus.enumFiles.definition);

test("schedule defaults are valid for every bound workspace and My Workspace pair", () => {
  assert.deepEqual(checkSchedules(), { schedulePairs: 4, scheduleDays: 7 });
});

test("invalid defaults, another write role, unmatched reads or inconsistent field choices block publication", t => {
  const root = mkdtempSync(join(tmpdir(), "cli-schedules-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const path of [corpus.cliBindings, corpus.cliSchedules, ...[93, 164, 102, 103, 108, 109, 175, 176, 181, 182].map(contract),
    ...[103, 109, 176, 182].map(source), ...[152, 156, 267, 277].map(definition)]) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    copyFileSync(join(repositoryRoot, path), join(root, path));
  }
  assert.equal(checkSchedules(root).schedulePairs, 4);
  for (const [path, mutate] of [
    [corpus.cliSchedules, p => { p.defaults.days = ["Other"]; }],
    [corpus.cliSchedules, p => { p.defaults.time = "12:15"; }],
    [corpus.cliSchedules, p => { p.defaults.notify = "Other"; }],
    [corpus.cliSchedules, p => { p.refreshable.write = "delete_model"; }],
    [corpus.cliSchedules, p => { p.not_refreshable.read = "read_schedule"; }],
    [contract(182), p => { p.method = "POST"; }],
    [contract(102), p => { p.path += "/other"; }],
    [contract(108), p => { p.response.variants[0].members.find(m => m.name === "days").items.type = "integer"; }],
    [definition(267), p => { p.values.pop(); }],
    [definition(277), p => { p.values = ["MailOnFailure"]; }],
    [contract(103), p => { delete p.body.members.find(m => m.name === "value.times").items.pattern; }],
    [source(103), p => { p.members.find(m => m.member === "body:value.localTimeZoneId").form.named = "other"; }],
  ]) {
    const original = readFileSync(join(root, path));
    const changed = JSON.parse(original);
    mutate(changed);
    writeFileSync(join(root, path), JSON.stringify(changed));
    assert.throws(() => checkSchedules(root), /schedule/u, String(mutate));
    writeFileSync(join(root, path), original);
  }
});
