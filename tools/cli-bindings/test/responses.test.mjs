import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { readOperations } from "../operations.mjs";
import { checkResponses } from "../responses.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const read = path => JSON.parse(readFileSync(join(repositoryRoot, path)));
const workspace = readOperations().read_workspace.workspace.id;
const specPath = read(corpus.index).ids.fabric[workspace.split("/")[1]].path;
const contract = id => join(id, corpus.contract);
const source = id => join(id, corpus.valueSource);
const enumPath = join(corpus.enumDirectory, "15", corpus.enumFiles.definition);

test("the workspace declaration regenerates and every CLI list maps to its own response", () => {
  assert.deepEqual(checkResponses(), { responseCollections: 9, capacityAttributes: 3 });
  const spec = read(specPath);
  const current = read(contract(workspace));
  const { operation, method } = findOperation(spec, current.plane, current.spotultra_id, authoring.operationKeys);
  const generated = generateContract({ definitions: spec.definitions, operation, method, plane: current.plane, id: current.spotultra_id, executionIdentity: current.execution_identity, rules });
  assert.deepEqual(generated.workspace, current.workspace);
  assert.deepEqual(current.workspace, { personal: { member: "type", value: "Personal" } });
});

test("classification, list identity, paging and selected record fields must agree at publication", t => {
  const root = mkdtempSync(join(tmpdir(), "cli-responses-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const files = [corpus.index, corpus.cliBindings, corpus.cliResponses, specPath, enumPath, contract(workspace), contract("fabric/107")];
  for (const id of ["fabric/1", "fabric/106", "fabric/15", "fabric/353", "fabric/367", "power-bi/101", "power-bi/174", "power-bi/110", "power-bi/183"]) files.push(contract(id), source(id));
  for (const file of files) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    copyFileSync(join(repositoryRoot, file), join(root, file));
  }
  assert.equal(checkResponses(root).responseCollections, 9);
  for (const [file, change] of [
    [contract(workspace), c => { c.workspace.personal.value = "Workspace"; }],
    [enumPath, d => { d.values = d.values.filter(value => value !== "Personal"); }],
    [contract("fabric/107"), c => { c.response.variants[0].members.find(m => m.name === "type").enum_ref = 1; }],
    [source("fabric/106"), s => { s.lists[0].key = null; }],
    [source("fabric/1"), s => { s.lists[0].name = "response:other[].displayName"; }],
    [source("power-bi/101"), s => { s.lists[0].records = "response:missing[]"; }],
    [contract("fabric/15"), c => { c.response.variants[0].pagination.collection_path = "other"; }],
    [contract("fabric/353"), c => { c.response.variants[0].members[0].items.members.find(m => m.name === "id").format = "date"; }],
    [corpus.cliResponses, value => { value.capacity.sku = "missing"; }],
    [corpus.cliResponses, value => { value.capacity.state = value.capacity.region; }],
    [corpus.cliResponses, value => { value.capacity.extra = "azureResourceId"; }],
  ]) {
    const value = read(file);
    change(value);
    writeFileSync(join(root, file), JSON.stringify(value));
    assert.throws(() => checkResponses(root), /CLI/u, file);
    copyFileSync(join(repositoryRoot, file), join(root, file));
  }
});
