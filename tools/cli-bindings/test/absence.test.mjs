import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkAbsence } from "../absence.mjs";

const { corpus } = loadConfig();
const file = id => join(id, corpus.contract);
const read = name => JSON.parse(readFileSync(join(repositoryRoot, name)));
const rules = [
  ["power-bi/164", "PowerBIEntityNotFound"],
  ["fabric/381", "ItemNotFound"],
  ["fabric/353", "ItemNotFound"],
];

test("the CLI recognizes only the reviewed absences on each bound read", () => {
  assert.deepEqual(checkAbsence(), { absenceReads: 3 });
  for (const [id, code] of rules) {
    assert.deepEqual(read(file(id)).response.variants.filter(v => v.lifecycle.kind === "absent"),
      [{ status: 404, lifecycle: { kind: "absent", error_codes: [code] } }]);
  }
});

test("ambiguous, missing, improperly scoped or malformed absences block publication", t => {
  const root = mkdtempSync(join(tmpdir(), "absence-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const files = [corpus.cliBindings, corpus.index, ...rules.map(([id]) => file(id)), file("power-bi/93"), file("onelake/43")];
  for (const name of files) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    copyFileSync(join(repositoryRoot, name), join(root, name));
  }
  assert.equal(checkAbsence(root).absenceReads, 3);
  const source = file("power-bi/164");
  for (const change of [
    (c, v) => { v.status = 403; },
    (c, v) => { v.lifecycle.error_codes = []; },
    (c, v) => { v.lifecycle.error_codes.push("Forbidden"); },
    (c, v) => { v.lifecycle.extra = true; },
    (c, v) => { c.response.variants.push(v); },
    c => { c.method = "POST"; },
    c => { c.response.variants = c.response.variants.filter(v => v.status !== 404); },
  ]) {
    const contract = read(source);
    change(contract, contract.response.variants.find(v => v.status === 404));
    writeFileSync(join(root, source), JSON.stringify(contract));
    assert.throws(() => checkAbsence(root), /absence/u);
  }
  copyFileSync(join(repositoryRoot, source), join(root, source));
  for (const id of ["power-bi/93", "onelake/43"]) {
    const contract = read(file(id));
    contract.response.variants.push(read(source).response.variants.find(v => v.status === 404));
    writeFileSync(join(root, file(id)), JSON.stringify(contract));
    assert.throws(() => checkAbsence(root), /unsupported CLI absence/u);
    copyFileSync(join(repositoryRoot, file(id)), join(root, file(id)));
  }
});
