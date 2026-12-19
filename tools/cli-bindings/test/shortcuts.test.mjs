import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { generateContract } from "../../update-operations/lib/contract/generate.mjs";
import { findOperation } from "../../update-operations/lib/spec/authoring.mjs";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkShortcuts } from "../shortcuts.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const read = name => JSON.parse(readFileSync(join(repositoryRoot, name)));
const source = read(corpus.index).ids.fabric["378"].path;
const create = join("fabric/378", corpus.contract);
const lookup = join("fabric/381", corpus.contract);
const definition = join(corpus.enumDirectory, "96", corpus.enumFiles.definition);

test("the shortcut write links to the bound read and declares a supported conflict choice", () => {
  const spec = read(source);
  const contract = read(create);
  const { operation, method } = findOperation(spec, contract.plane, contract.spotultra_id, authoring.operationKeys);
  const generated = generateContract({ definitions: spec.definitions, operation, method, plane: contract.plane, id: contract.spotultra_id, executionIdentity: contract.execution_identity, rules });
  assert.deepEqual(generated.shortcut, contract.shortcut);
  assert.equal(contract.shortcut.conflict_policy, "CreateOrOverwrite");
  assert.deepEqual(checkShortcuts(), { shortcutOperations: 2 });
});

test("stale mappings, wrong reads and unrecognized conflict policies block publication", t => {
  const root = mkdtempSync(join(tmpdir(), "shortcut-rules-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const path of [corpus.index, corpus.cliBindings, create, lookup, source, definition, join("fabric/378", corpus.valueSource)]) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    copyFileSync(join(repositoryRoot, path), join(root, path));
  }
  assert.equal(checkShortcuts(root).shortcutOperations, 2);
  for (const [file, change] of [
    [create, c => { c.shortcut.read.spotultra_id = "378"; }],
    [create, c => { c.shortcut.conflict_policy = "Unknown"; }],
    [definition, e => { e.values = ["Abort"]; }],
    [lookup, c => { c.host = "other.invalid"; }],
  ]) {
    const changed = read(file);
    change(changed);
    writeFileSync(join(root, file), JSON.stringify(changed));
    assert.throws(() => checkShortcuts(root), /shortcut/i);
    copyFileSync(join(repositoryRoot, file), join(root, file));
  }
});
