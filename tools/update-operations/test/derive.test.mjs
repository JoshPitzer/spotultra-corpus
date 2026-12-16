import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { applyRequest } from "../lib/commands/apply.mjs";
import { createCorpus, request } from "./support/corpus.mjs";
import { commitAll, config, git, identityTable, temporary, write } from "./support/fixture.mjs";

const SPEC = "tools/sources/authoring/onelake/actions/storage-dfs-get-list.json";
const KEY = "/{workspaceGUID}?resource=filesystem";
const provenance = { repository: "https://example.invalid/docs.git", commit: "0".repeat(40), committed: "2026-11-12T15:15:11Z", file: "docs/page.md", pointer: "## List", url: "https://example.invalid/docs/page.md" };

function spec() {
  return {
    swagger: "2.0",
    paths: {
      [KEY]: {
        get: {
          operationId: "FileSystem_ListPaths",
          description: identityTable,
          parameters: [
            { name: "workspaceGUID", in: "path", required: true, type: "string" },
            { name: "resource", in: "query", required: true, type: "string", "x-spotultra-fixed-value": "filesystem" },
            { name: "recursive", in: "query", required: true, type: "boolean" },
          ],
          responses: { 200: { schema: { type: "object", properties: { paths: { type: "array", items: { type: "object", properties: { name: { type: "string" } } } } } } } },
          "x-spotultra-operation": "list-paths",
          "x-spotultra-spotultra-id": "72",
          "x-spotultra-plane": "OneLake",
          "x-spotultra-host": "api.onelake.fabric.microsoft.com",
          "x-spotultra-base-path": "",
          "x-spotultra-full-path": KEY,
        },
      },
    },
  };
}

function onelake(t, committed = provenance.committed) {
  const corpus = temporary("update-operations-derive-");
  const work = temporary("update-operations-derive-requests-");
  t.after(() => [corpus, work].forEach((directory) => directory.remove()));
  const root = corpus.directory;
  createCorpus(root);
  write(root, SPEC, spec());
  commitAll(root);
  const apply = (name, value) => applyRequest({ root, requestFile: request(work.directory, name, value), config });
  const read = (relative) => JSON.parse(readFileSync(path.join(root, relative), "utf8"));
  const result = apply("derive.json", { operations: [{ action: "derive", plane: "onelake", id: "72", spec: SPEC, provenance: { ...provenance, committed } }] });
  return { root, apply, read, result };
}

test("derives every corpus file of a hand-written spec operation, with selector conditions from its fixed values", (t) => {
  const { read, result } = onelake(t);
  assert.equal(result.applied, true);
  const contract = read("onelake/72/operation-contract/operation-contract.json");
  assert.equal(contract.query_parameters.members[0].fixed_value, "filesystem");
  assert.deepEqual(contract.selector, { conditions: [{ location: "query", name: "resource", operator: "equals", value: "filesystem" }] });
  assert.equal(read("index.json").ids.onelake["72"].last_updated, provenance.committed);
});

test("writes last_updated and generated_at in UTC when the source time has an offset", (t) => {
  const { read } = onelake(t, "2026-11-12T23:15:11-05:00");
  const index = read("index.json");
  assert.equal(index.ids.onelake["72"].last_updated, "2026-11-13T04:15:11Z");
  assert.equal(index.generated_at, "2026-11-13T04:15:11Z");
});

test("applies a hand edit of an existing spec copy against the version named by since", (t) => {
  const { root, apply, read } = onelake(t);
  commitAll(root);
  const since = git(root, ["rev-parse", "HEAD"]);
  const edited = read(SPEC);
  edited.paths[KEY].get.parameters.push({ name: "upn", in: "query", required: false, type: "boolean" });
  write(root, SPEC, edited);
  commitAll(root);
  const contractFile = path.join(root, "onelake/72/operation-contract/operation-contract.json");
  const contract = JSON.parse(readFileSync(contractFile, "utf8"));
  contract.response.variants[0].members[0].always_present = true;
  writeFileSync(contractFile, `${JSON.stringify(contract, null, 2)}\n`);
  commitAll(root);
  apply("since.json", { operations: [{ action: "derive", plane: "onelake", id: "72", since, provenance }] });
  const next = JSON.parse(readFileSync(contractFile, "utf8"));
  assert.deepEqual(next.query_parameters.members.map((member) => member.name), ["resource", "recursive", "upn"]);
  assert.equal(next.response.variants[0].members[0].always_present, true);
});

test("refuses a derive request without provenance", (t) => {
  const { apply } = onelake(t);
  assert.throws(() => apply("bare.json", { operations: [{ action: "derive", plane: "onelake", id: "72", spec: SPEC }] }), /operations\[0\] \(onelake\/72\) provenance: is required for derive/);
});

test("re-applies a derive with the routing conditions it states, an absent or present one without a value, and writes nothing the second time", (t) => {
  const { root, apply, read } = onelake(t);
  commitAll(root);
  const conditions = [
    { location: "query", name: "resource", operator: "equals", value: "filesystem" },
    { location: "query", name: "comp", operator: "absent" },
    { location: "query", name: "recursive", operator: "present" },
  ];
  const entry = { action: "derive", plane: "onelake", id: "72", spec: SPEC, provenance, conditions };
  apply("conditions.json", { operations: [entry] });
  assert.deepEqual(read("onelake/72/operation-contract/operation-contract.json").selector, { conditions });
  commitAll(root);
  apply("again.json", { operations: [entry] });
  assert.equal(git(root, ["status", "--porcelain"]), "");
  const { conditions: omitted, ...refresh } = entry;
  apply("refresh.json", { operations: [refresh] });
  assert.deepEqual(read("onelake/72/operation-contract/operation-contract.json").selector, { conditions });
  assert.throws(() => apply("invalid.json", { operations: [{ ...refresh, conditions: [
    { location: "query", name: "recursive", operator: "absent" },
  ] }] }), /selector for onelake\/72/);
  assert.equal(git(root, ["status", "--porcelain"]), "");
});

test("refuses a routing condition whose value does not fit its operator", (t) => {
  const { apply } = onelake(t);
  for (const condition of [{ location: "query", name: "comp", operator: "absent", value: "x" }, { location: "query", name: "comp", operator: "equals" }]) {
    assert.throws(() => apply("bad.json", { operations: [{ action: "derive", plane: "onelake", id: "72", spec: SPEC, provenance, conditions: [condition] }] }), /conditions: must be an array of objects with location, name, operator, and value unless the operator is absent or present/);
  }
});
