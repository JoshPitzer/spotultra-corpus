import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkBindings } from "../check.mjs";
import { parseOperations, readOperations } from "../operations.mjs";

const { corpus } = loadConfig();
const yaml = readFileSync(join(repositoryRoot, corpus.cliBindings), "utf8");

test("all CLI bindings point to live operations and usable request fields", () => {
  assert.deepEqual(checkBindings(), { roles: 34, bindings: 45, personal: 11, inputs: 128 });
  const operations = readOperations();
  assert.deepEqual(operations.read_model, {
    workspace: { id: "power-bi/164", slots: { workspace: "path:groupId", item: "path:datasetId" } },
    personal: { id: "power-bi/93", slots: { item: "path:datasetId" } },
  });
  assert.deepEqual(operations.list_connections.workspace.slots, {});
  assert.equal(operations.upload_file.workspace.slots.content, "body:$root");
  assert.equal(operations.refresh_history.personal.slots.top, "query:$top");
  assert.deepEqual(parseOperations(yaml.trimEnd()), operations);
});

test("only unique, safe block mappings can declare roles, variants and slots", () => {
  const role = "read_model:\n  workspace: power-bi/164";
  const slots = role + "\n  slots:\n    workspace: path:groupId";
  for (const text of [
    "", "\n", "read_model:", "read_model:\n  personal: power-bi/93",
    role + "\n  workspace: power-bi/93", role + "\n  personal: power-bi/93",
    role + "\n  name: Wrong", role + "\n  path: /api", role + "\n  extra:",
    role + "\n  slots:", role + "\n  slots: {}", role + "\n  slots:\n   item: path:id",
    role + "\nread_model:\n  workspace: fabric/1", role + "\nother:\n  workspace: power-bi/164",
    role.replace("164", "01"), role.replace("164", "../1"), role.replace("  ", "\t"),
    role.replace(": ", ": &ref "), role.replace("power-bi/164", "*ref"), role.replace(": ", ": !!str "),
    role.replace("power-bi/164", '"power-bi/164"'), role + " # comment", role + "\r\n",
    role.replace("read_model", "prototype"), role.replace("read_model", "null"),
    slots + "\n    workspace: path:id", slots + "\n    item: path:groupId",
    slots + "\n    __proto__: body:other", slots + "\n    constructor: body:other",
    slots + "\n    item: body:a.constructor", slots + "\n    item: body:a..b",
    slots + "\n    item: body:a.", slots + "\n    item: [body:id]", slots + "\n  personal: power-bi/93",
    slots + "\n  slots:\n    item: path:id", slots.replace("  slots:", "\n  slots:"),
  ]) assert.throws(() => parseOperations(text), /Invalid CLI operation mapping/u, text);
});

test("publication rejects invalid identities, routes, retired operations and unusable inputs", t => {
  const root = mkdtempSync(join(tmpdir(), "cli-bindings-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const operations = readOperations();
  const files = [corpus.index, corpus.cliBindings];
  const { ids } = JSON.parse(readFileSync(join(repositoryRoot, corpus.index)));
  for (const columns of Object.values(operations)) {
    for (const { id } of Object.values(columns)) {
      const [directory, number] = id.split("/");
      files.push(join(id, corpus.contract), join(id, corpus.identity), ids[directory][number].path);
    }
  }
  for (const file of files) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    copyFileSync(join(repositoryRoot, file), join(root, file));
  }
  assert.equal(checkBindings(root).bindings, 45);
  for (const [before, after] of [
    ["fabric/113", "fabric/999999"], ["path:workspaceId", "path:other"],
    ["    item: path:datasetId\n", ""], ["body:$root", "body:content"],
    ["body:target", "body:target.oneLake"], [/(read_file:[\s\S]*?    path: path:itemRelativePath)/u, "$1\n    version: header:x-ms-version"],
  ]) {
    const changed = yaml.replace(before, after);
    assert.notEqual(changed, yaml);
    writeFileSync(join(root, corpus.cliBindings), changed);
    assert.throws(() => checkBindings(root), /CLI|slot/u);
  }
  writeFileSync(join(root, corpus.cliBindings), yaml);
  for (const [file, change] of [
    [join("fabric/113", corpus.identity), identity => { identity.operation += "Other"; }],
    [join("fabric/113", corpus.contract), contract => { contract.path += "/other"; }],
    [ids.fabric["113"].path, spec => { spec.paths["/duplicate"] = Object.values(spec.paths).find(item => Object.values(item).some(op => op["x-spotultra-spotultra-id"] === "113")); }],
    [corpus.index, index => { index.ids.fabric["113"].retired = {}; }],
  ]) {
    const data = JSON.parse(readFileSync(join(root, file)));
    change(data);
    writeFileSync(join(root, file), JSON.stringify(data));
    assert.throws(() => checkBindings(root), /CLI/u);
    copyFileSync(join(repositoryRoot, file), join(root, file));
  }
});
