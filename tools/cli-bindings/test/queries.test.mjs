import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { serializeJson } from "../../update-operations/lib/files.mjs";
import { readOperations } from "../operations.mjs";
import { checkQueries } from "../queries.mjs";

const { corpus } = loadConfig();
const contracts = Object.values(readOperations().execute_queries).map(row => join(row.id, corpus.contract));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "model-queries-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const filename of [corpus.cliBindings, corpus.cliQueries, ...contracts]) {
    mkdirSync(dirname(join(root, filename)), { recursive: true });
    copyFileSync(join(repositoryRoot, filename), join(root, filename));
  }
  return root;
}

function rejected(root, name, change) {
  const path = join(root, name);
  const original = readFileSync(path, "utf8");
  const value = JSON.parse(original);
  change(value);
  writeFileSync(path, serializeJson(value));
  try { assert.throws(() => checkQueries(root), /query/u, String(change)); }
  finally { writeFileSync(path, original); }
}

test("both ExecuteQueries variants support the same four model projections", () => {
  assert.deepEqual(checkQueries(), { shapeQueries: 4 });
});

test("model projections permit only the intended view and column pairs", t => {
  const root = fixture(t);
  for (const change of [
    d => { delete d.shape.measures; }, d => { d.include_nulls = 1; },
    d => { d.shape.tables = d.shape.columns; },
    d => { d.shape.columns += " EVALUATE Sales"; },
    d => { d.shape.measures = d.shape.measures.replace("[Name]", "[Expression]"); },
    d => { d.shape.extra = "EVALUATE 1"; },
  ]) rejected(root, corpus.cliQueries, change);
});

test("a request, effect or response change in either variant cannot silently break model reads", t => {
  const root = fixture(t);
  for (const name of contracts) for (const change of [
    d => { delete d.effect; },
    d => { d.body.members.find(m => m.type === "array").items.members[0].name = "changed"; },
    d => { d.body.members.find(m => m.type === "boolean").type = "string"; },
    d => { d.response.variants[0].members.find(m => m.type === "array").name = "other"; },
    d => { d.response.variants[0].members.find(m => m.type === "array").items.members = []; },
  ]) rejected(root, name, change);
});
