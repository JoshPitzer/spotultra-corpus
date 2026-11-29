import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { generatorAt, workingGenerator } from "../lib/operations/generator-at.mjs";
import { regenerateContracts } from "../lib/commands/regenerate.mjs";
import { commitAll, config, git, upstreamSwagger, write } from "./support/fixture.mjs";
import { widgetScenario } from "./support/scenario.mjs";

const TOOL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENTRY = path.join(TOOL, "update.mjs");
const CONTRACT = "fabric/229/operation-contract/operation-contract.json";
const GET_PATH = "/workspaces/{workspaceId}/widgets/{widgetId}";
const HEADERS = { members: [{ name: "etag", type: "string", always_present: false }] };

function installTool(root, contract = {}) {
  const settings = JSON.parse(readFileSync(path.join(TOOL, "config.json"), "utf8"));
  write(root, settings.layoutConfig, JSON.parse(readFileSync(path.resolve(TOOL, "../..", settings.layoutConfig), "utf8")));
  write(root, settings.swaggerConfig, config.authoring.swagger);
  for (const file of settings.regenerate.sharedModules) write(root, file, readFileSync(path.resolve(TOOL, "../..", file), "utf8"));
  cpSync(path.join(TOOL, "lib"), path.join(root, config.regenerate.tool, "lib"), { recursive: true });
  write(root, `${config.regenerate.tool}/config.json`, { ...settings, contract: { ...settings.contract, ...contract } });
  return commitAll(root);
}

function headerScenario(t, edit = () => {}) {
  const version = upstreamSwagger();
  version.swagger.paths[GET_PATH].get.responses[200].headers = { ETag: { type: "string" } };
  const scenario = widgetScenario({ versions: [version] });
  t.after(scenario.remove);
  const contract = scenario.json(CONTRACT);
  delete contract.response.variants[0].headers;
  edit(contract);
  write(scenario.root, CONTRACT, contract);
  const since = installTool(scenario.root, { responseHeaderPlanes: config.contract.responseHeaderPlanes.filter((plane) => plane !== "Fabric") });
  installTool(scenario.root);
  return { ...scenario, since, regenerate: (commit = since) => regenerateContracts({ root: scenario.root, since: commit, config }) };
}

test("brings a generator change to the committed contracts, keeping hand-made details, and writes nothing the second time", async (t) => {
  const scenario = headerScenario(t, (contract) => {
    contract.response.variants[0].members[1].always_present = true;
  });
  const cards = Object.fromEntries(config.corpus.cards.map((card) => [card, scenario.text(`fabric/229/${card}.md`)]));
  const result = await scenario.regenerate();
  assert.equal(result.applied, true);
  assert.equal(result.changed, 1);
  assert.deepEqual(result.operations.map((entry) => entry.operation), ["fabric/229"]);
  assert.deepEqual(result.enums, { added: [], extended: [] });
  assert.deepEqual(result.files, [CONTRACT]);
  const contract = scenario.json(CONTRACT);
  assert.deepEqual(contract.response.variants[0].headers, HEADERS);
  assert.equal(contract.response.variants[0].members[1].always_present, true);
  for (const card of config.corpus.cards) assert.equal(scenario.text(`fabric/229/${card}.md`), cards[card]);
  scenario.commit();
  const again = await scenario.regenerate();
  assert.equal(again.applied, true);
  assert.equal(again.changed, 0);
  assert.deepEqual(again.files, []);
  assert.equal(scenario.status(), "");
});

test("writes nothing and lists the operation when the corpus and the generator change one value", async (t) => {
  const scenario = headerScenario(t, (contract) => {
    contract.response.variants[0].headers = { members: [{ name: "etag", type: "integer", always_present: false }] };
  });
  const before = scenario.text(CONTRACT);
  const result = await scenario.regenerate();
  assert.equal(result.applied, false);
  assert.deepEqual(result.conflicts.map((entry) => entry.operation), ["fabric/229"]);
  assert.match(result.conflicts[0].conflicts[0].path, /headers\.members\[name:"etag"\]\.type$/);
  assert.equal(scenario.text(CONTRACT), before);
  assert.equal(scenario.status(), "");
});

test("refuses a dirty working tree", async (t) => {
  const scenario = headerScenario(t);
  writeFileSync(scenario.file("index.json"), `${scenario.text("index.json")}\n`);
  await assert.rejects(scenario.regenerate(), /uncommitted/);
});

test("leaves a retired operation as it is", async (t) => {
  const scenario = headerScenario(t);
  const retirement = scenario.apply({ operations: [{ action: "retire", plane: "fabric", id: "229", removed_on: null, evidence: "Microsoft no longer publishes Widgets_GetWidget.", replaced_by: [{ operation: "fabric/228" }] }] });
  assert.equal(retirement.applied, true);
  scenario.commit();
  const before = scenario.text(CONTRACT);
  const result = await scenario.regenerate();
  assert.equal(result.applied, true);
  assert.equal(result.changed, 0);
  assert.deepEqual(result.files, []);
  assert.equal(scenario.text(CONTRACT), before);
});

test("refuses a since that is not a full commit, not a commit of the corpus, or holds no generator", async (t) => {
  const scenario = headerScenario(t);
  const short = spawnSync(process.execPath, [ENTRY, "regenerate", "--since", scenario.since.slice(0, 12), "--corpus", scenario.root], { encoding: "utf8" });
  assert.equal(short.status, 2);
  assert.match(short.stderr, /--since must be a full 40-character commit id/);
  const missing = spawnSync(process.execPath, [ENTRY, "regenerate", "--corpus", scenario.root], { encoding: "utf8" });
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /--since is required/);
  await assert.rejects(scenario.regenerate("0".repeat(40)), /is not a commit of/);
  const first = git(scenario.root, ["rev-list", "--max-parents=0", "HEAD"]);
  await assert.rejects(scenario.regenerate(first), /has no tools\/update-operations\/lib\/contract\/generate\.mjs/);
  assert.equal(scenario.status(), "");
});

test("exits 0 when the command line regenerates and 1 when it writes nothing for a conflict", (t) => {
  const run = (scenario) => spawnSync(process.execPath, [ENTRY, "regenerate", "--since", scenario.since, "--corpus", scenario.root], { encoding: "utf8" });
  const clean = headerScenario(t);
  const applied = run(clean);
  assert.equal(applied.status, 0);
  assert.deepEqual(JSON.parse(applied.stdout).files, [CONTRACT]);
  const conflicting = headerScenario(t, (contract) => {
    contract.response.variants[0].headers = { members: [{ name: "etag", type: "integer", always_present: false }] };
  });
  const refused = run(conflicting);
  assert.equal(refused.status, 1);
  assert.equal(JSON.parse(refused.stdout).applied, false);
});

test("archived and current generation each read their revision's enum and pagination vocabulary", async (t) => {
  const scenario = widgetScenario({ seeded: false });
  t.after(scenario.remove);
  const base = installTool(scenario.root);
  const original = config.contract.swagger;
  const changed = { ...original, enumExtension: "fixtureEnum", modelAsString: "open", pageable: "fixturePages", itemName: "records" };
  write(scenario.root, config.swaggerConfig, changed);
  scenario.commit();
  const keys = config.authoring.operationKeys;
  const operation = { operationId: "List", [keys.fullPath]: "/items", [keys.host]: "api.fabric.microsoft.com",
    [original.pageable]: { [original.itemName]: "previous" }, [changed.pageable]: { [changed.itemName]: "current" },
    responses: { 200: { schema: { type: "object", properties: {
      kind: { type: "string", enum: ["Blue"], [original.enumExtension]: { [original.modelAsString]: true }, [changed.enumExtension]: { [changed.modelAsString]: false } },
    } } } },
  };
  const plane = { name: "Fabric" };
  const found = { operation, method: "get" };
  const before = (await generatorAt(scenario.root, base, config.regenerate))(found, {}, plane, "1", "either").response.variants[0];
  const after = (await workingGenerator(scenario.root, config.regenerate))(found, {}, plane, "1", "either").response.variants[0];
  assert.deepEqual([before.pagination.collection_path, before.members[0].enum.closed], ["previous", false]);
  assert.deepEqual([after.pagination.collection_path, after.members[0].enum.closed], ["current", true]);
});
