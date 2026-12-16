import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { checkItemDiagnostics } from "../item-diagnostics.mjs";

const { corpus, contract: rules, authoring } = loadConfig();
const read = path => JSON.parse(readFileSync(join(repositoryRoot, path)));
const { ids } = read(corpus.index);
const annotation = "x-spotultra-diagnostics";

test("each reviewed GET regenerates its own diagnostic and retains its original recovery semantics", () => {
  assert.deepEqual(checkItemDiagnostics(), { itemDiagnostics: 18, pathDiagnostics: 1 });
  for (const [plane, numbers, ...codes] of [
    ["power-bi", [164, 201, 275], "PowerBIEntityNotFound"],
    ["power-bi", [93, 101, 102, 108, 110, 113], "ItemNotFound"],
    ["power-bi", [174, 175, 181, 183, 186], "ItemNotFound"],
    ["fabric", [367, 368], "ItemNotFound"],
    ["fabric", [353, 381], "ItemNotFound", "EntityNotFound"],
  ]) for (const number of numbers) {
    const id = String(number);
    const contract = read(join(plane, id, corpus.contract));
    const source = read(ids[plane][id].path);
    const { operation, method } = findOperation(source, contract.plane, id, authoring.operationKeys);
    const generated = generateContract({ definitions: source.definitions, operation, method, plane: contract.plane,
      id, executionIdentity: contract.execution_identity, rules });
    assert.deepEqual(contract.diagnostics, { item_not_found: { status: 404, error_codes: codes } });
    assert.deepEqual(generated.diagnostics, contract.diagnostics);
    const absent = contract.response.variants.filter(v => v.lifecycle.kind === "absent");
    assert.equal(absent.length, [164, 353, 381].includes(number) ? 1 : 0);
    if (number === 353 || number === 381) assert.deepEqual(absent[0].lifecycle.error_codes, ["ItemNotFound"]);
  }
});

test("stale, malformed or mixed-purpose diagnostic settings are rejected", t => {
  const root = mkdtempSync(join(tmpdir(), "item-diagnostics-"));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  function write(file, data) {
    mkdirSync(dirname(join(root, file)), {recursive: true});
    writeFileSync(join(root, file), JSON.stringify(data, null, 2) + "\n");
  }
  const entry = ids["power-bi"]["201"];
  const path = join("power-bi/201", corpus.contract);
  mkdirSync(dirname(join(root, corpus.cliBindings)), {recursive: true});
  writeFileSync(join(root, corpus.cliBindings), readFileSync(join(repositoryRoot, corpus.cliBindings)));
  write(corpus.index, { ids: { "power-bi": { "201": entry } } });
  write(path, read(path));
  write(entry.path, read(entry.path));
  assert.equal(checkItemDiagnostics(root).itemDiagnostics, 1);
  for (const change of [
    d => { d.status = 403; }, d => { d.error_codes = []; }, d => { d.error_codes = [""]; },
    d => { d.error_codes = ["*"]; }, d => { d.error_codes.push(d.error_codes[0]); },
    d => { d.recover_uncertain_write = true; }, d => { d.retry = true; },
  ]) {
    const contract = read(path);
    const source = read(entry.path);
    change(contract.diagnostics.item_not_found);
    source.paths[contract.path].get[annotation] = contract.diagnostics;
    write(path, contract);
    write(entry.path, source);
    assert.throws(() => checkItemDiagnostics(root), /invalid item diagnostic/u);
  }
  write(entry.path, read(entry.path));
  const contract = read(path);
  delete contract.diagnostics;
  write(path, contract);
  assert.throws(() => checkItemDiagnostics(root), /source mismatch/u);
});

test("the OneLake file read regenerates a path diagnostic without declaring write recovery", t => {
  const root = mkdtempSync(join(tmpdir(), "path-diagnostic-"));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  const id = "43";
  const entry = ids.onelake[id];
  const file = join("onelake", id, corpus.contract);
  const contract = read(file);
  const source = read(entry.path);
  const { operation, method } = findOperation(source, contract.plane, id, authoring.operationKeys);
  const generated = generateContract({definitions: source.definitions, operation, method, plane: contract.plane,
    id, executionIdentity: contract.execution_identity, rules});
  assert.deepEqual(generated.diagnostics, contract.diagnostics);
  assert.deepEqual(contract.diagnostics, {path_not_found: {status: 404, error_codes: ["PathNotFound"]}});
  assert.ok(contract.response.variants.every(v => v.lifecycle.kind !== "absent"));
  function write(name, data) {
    mkdirSync(dirname(join(root, name)), {recursive: true});
    writeFileSync(join(root, name), JSON.stringify(data, null, 2) + "\n");
  }
  write(corpus.index, {ids: {onelake: {[id]: entry}}});
  mkdirSync(dirname(join(root, corpus.cliBindings)), {recursive: true});
  writeFileSync(join(root, corpus.cliBindings), readFileSync(join(repositoryRoot, corpus.cliBindings)));
  const rule = contract.diagnostics.path_not_found;
  for (const diagnostics of [undefined, {item_not_found: rule}, {item_not_found: rule, path_not_found: rule},
    {path_not_found: {...rule, status: 403}}, {path_not_found: {...rule, retry: true}}]) {
    operation[annotation] = diagnostics;
    write(entry.path, source);
    write(file, {...contract, diagnostics});
    assert.throws(() => checkItemDiagnostics(root), /diagnostic/u);
  }
});
