import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { readCorpus } from "../lib/corpus/read.mjs";
import { config, fixtures } from "./helpers.mjs";

test("corpus operations combine the contract with the source spec they cite", () => {
  const operations = readCorpus(path.join(fixtures, "corpus"), config);
  assert.deepEqual(
    operations.map((operation) => [operation.id, operation.pathKey, operation.lifecycle.preview]),
    [
      ["1", "/v1/workspaces/{workspaceId}/widgets", false],
      ["2", "/v1/workspaces/{workspaceId}/widgets?beta=true", true],
    ],
  );
  assert.deepEqual(operations[1].signature.parameters, ["path:workspaceId!", "query:beta!"]);
  assert.deepEqual(operations[0].signature.subtypes, { body: [], responses: {} });
  assert.equal(operations[0].spec.lastUpdated, "2026-08-02T00:00:00Z");
});

test("the annotation that ties a spec operation to a corpus id comes from the configuration", () => {
  const renamed = { ...config, corpus: { ...config.corpus, annotations: { id: "x-other-id", plane: "x-spotultra-plane" } } };
  assert.throws(() => readCorpus(path.join(fixtures, "corpus"), renamed), /Expected one operation with x-other-id 1 on Fabric/);
});
