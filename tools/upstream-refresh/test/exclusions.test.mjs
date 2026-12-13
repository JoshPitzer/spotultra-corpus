import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { loadConfig } from "../lib/config.mjs";
import { configurationDigests } from "../lib/config/digest.mjs";
import { configurationProblems } from "../lib/config/validate.mjs";
import { readJson } from "../lib/files.mjs";
import { toolRoot } from "../lib/locations.mjs";
import { renderMarkdown } from "../lib/output/markdown.mjs";
import { baselineOf, corpusOperation, result, upstreamRecord } from "./records.mjs";

const real = readJson(path.join(toolRoot, "config.json"));
const date = "2026-12-12";

const storageBase = { id: "storage", plane: "fabric", kind: "git", format: "swagger", match: "operation-id", compare: ["method"] };
const docsBase = { id: "docs", plane: "fabric", kind: "git", format: "endpoint-docs", match: "path", compare: [] };

function storage(exclusions) {
  return { ...storageBase, exclusions };
}

function stored(operationId, method = "GET", pathKey = "/") {
  return upstreamRecord(method, pathKey, { operationId }, storageBase);
}

function owned(id, operationId, overrides = {}) {
  return corpusOperation(id, "GET", `/${id}`, { operationId, ...overrides });
}

const rejected = { operationId: "Service_GetStatistics", basis: "live-rejected", date, evidence: "GET /?restype=service&comp=stats answered 404." };
const covered = { operationId: "Blob_Download", basis: "covered-by", coveredBy: "fabric/1", date, evidence: "The same GET request as Path_Read (fabric/1)." };

test("an excluded upstream operation leaves new and is listed, with its basis, under excluded", () => {
  const output = result({
    sources: [storage([rejected, covered])],
    corpus: [owned("1", "Path_Read")],
    upstream: { storage: [stored("Path_Read"), stored("Blob_Download"), stored("Service_GetStatistics", "GET", "/?restype=service&comp=stats"), stored("Container_Rename", "PUT")] },
    previous: baselineOf({ storage: [stored("Path_Read"), stored("Container_Rename", "PUT")] }),
  });
  assert.deepEqual(output.new.map((record) => record.key), ["Container_Rename"]);
  assert.deepEqual(output.excluded.map((record) => [record.key, record.exclusion]), [
    ["Blob_Download", { basis: "covered-by", coveredBy: "fabric/1", date, evidence: covered.evidence }],
    ["Service_GetStatistics", { basis: "live-rejected", coveredBy: undefined, date, evidence: rejected.evidence }],
  ]);
  assert.equal(output.excluded[1].pathKey, "/?restype=service&comp=stats");
  assert.deepEqual(output.exclusionReview, []);
  assert.equal(output.summary.fabric.new, 1);
  assert.equal(output.summary.fabric.excluded, 2);
  const markdown = renderMarkdown(output);
  assert.match(markdown, /\| plane \| new \| removed \| retired \| deprecated \| changed \| divergent \| unresolved \| unchanged \| excluded \|\n\| --- (\| --- ){9}\|\n\| fabric \| 1 \| 0 \| 0 \| 0 \| 0 \| 0 \| 0 \| 1 \| 2 \|/);
  assert.match(markdown, /## excluded \(2\)\n\n[^\n]+\n\n\| plane \| source \| key \| basis \| evidence \|\n\| --- \| --- \| --- \| --- \| --- \|\n\| fabric \| storage \| Blob_Download \| covered-by fabric\/1, 2026-12-12 \| The same GET request as Path_Read \(fabric\/1\)\. \|\n\| fabric \| storage \| Service_GetStatistics \| live-rejected, 2026-12-12 \| GET \/\?restype=service&comp=stats answered 404\. \|\n/);
  assert.match(markdown, /## Exclusions to review \(0\)\n\n[^\n]+\n\nNone\.\n/);
});

test("path exclusions name the method and the path as published, placeholders and case aside", () => {
  const docs = { ...docsBase, exclusions: [{ method: "GET", path: "/common/v1/<WorkspaceID>/<ItemID>/tables/sales/additionalMetadata", basis: "covered-by", coveredBy: "fabric/1", date, evidence: "The docs' example of fabric/1." }] };
  const published = upstreamRecord("GET", "/common/v1/<WorkspaceID>/<ItemID>/tables/sales/additionalMetadata", {}, docsBase);
  const output = result({ sources: [docs], corpus: [owned("1", "Op_1")], upstream: { docs: [published, upstreamRecord("POST", "/v1/read", {}, docsBase)] } });
  assert.deepEqual(output.excluded.map((record) => record.key), ["GET /common/v1/{}/{}/tables/sales/additionalmetadata"]);
  assert.deepEqual(output.new.map((record) => record.key), ["POST /v1/read"]);
});

test("an exclusion that a live corpus operation now matches, or that upstream no longer publishes, is flagged for review", () => {
  const exclusions = [
    { ...rejected, operationId: "Path_Read" },
    { ...rejected, operationId: "Blob_Seal" },
    { ...rejected, operationId: "Blob_Gone" },
  ];
  const corpus = [owned("1", "Path_Read"), owned("2", "Path_Read"), owned("3", "Blob_Seal", { retirement: { replacedBy: [] } })];
  const output = result({ sources: [storage(exclusions)], corpus, upstream: { storage: [stored("Path_Read"), stored("Blob_Seal")] } });
  assert.deepEqual(output.exclusionReview.map((record) => [record.key, record.reason, record.corpus]), [
    ["Blob_Gone", "missing", undefined],
    ["Path_Read", "matched", ["fabric/1", "fabric/2"]],
  ]);
  assert.deepEqual(output.excluded, []);
  assert.deepEqual(output.new, []);
  assert.equal(output.operations.find((record) => record.id === "1").class, "unchanged");
  const markdown = renderMarkdown(output);
  assert.match(markdown, /## Exclusions to review \(2\)\n\n[^\n]+\n\n\| plane \| source \| key \| problem \| basis \|\n\| --- \| --- \| --- \| --- \| --- \|\n\| fabric \| storage \| Blob_Gone \| no longer published upstream \| live-rejected, 2026-12-12 \|\n\| fabric \| storage \| Path_Read \| matched by the live corpus operation fabric\/1, fabric\/2 \| live-rejected, 2026-12-12 \|\n/);
});

test("a covered-by exclusion whose corpus operation is retired or missing is flagged for review", () => {
  const exclusions = [covered, { ...covered, operationId: "Blob_Delete", coveredBy: "fabric/9" }];
  const corpus = [owned("1", "Path_Read", { retirement: { replacedBy: [] } })];
  const output = result({ sources: [storage(exclusions)], corpus, upstream: { storage: [stored("Blob_Download"), stored("Blob_Delete", "DELETE")] } });
  assert.deepEqual(output.exclusionReview.map((record) => [record.key, record.reason, record.corpus]), [
    ["Blob_Delete", "cover-not-live", ["fabric/9"]],
    ["Blob_Download", "cover-not-live", ["fabric/1"]],
  ]);
  assert.deepEqual(output.excluded.map((record) => record.key), ["Blob_Delete", "Blob_Download"]);
  assert.match(renderMarkdown(output), /\| Blob_Delete \| names fabric\/9, which is not a live corpus operation \| covered-by fabric\/9, 2026-12-12 \|/);
});

function variant(change) {
  const copy = structuredClone(real);
  change(copy);
  return copy;
}

const sourceIndex = (config, id) => config.sources.findIndex((source) => source.id === id);

test("exclusion entries are validated: keys, identity, basis, coveredBy, date, evidence and repeats", () => {
  const problems = configurationProblems(
    variant((config) => {
      const storageSource = config.sources[sourceIndex(config, "azure-storage-specs")];
      storageSource.exclusions = [
        { ...rejected, reason: "x" },
        { ...rejected, operationId: "A", evidence: " " },
        { ...rejected, operationId: "B", method: "GET", basis: "guess", date: "2026-02-30" },
        { ...covered, operationId: "C", coveredBy: "nowhere/1" },
        { ...rejected, operationId: "D", coveredBy: "onelake/1" },
        { ...rejected, operationId: "Service_GetStatistics", evidence: "Again." },
        "Blob_Delete",
      ];
      const docs = config.sources[sourceIndex(config, "fabric-docs-table-apis")];
      docs.exclusions = [{ operationId: "X", basis: "parity-page", date, evidence: "Wrong identity." }];
      config.sources[0].exclusions = { operationId: "Y" };
    }),
  );
  assert.deepEqual(problems, [
    "sources[0] (fabric-rest-api-specs): exclusions must be a list",
    "sources[2] (azure-storage-specs): exclusions[0] (Service_GetStatistics) has unknown key(s) reason; allowed: operationId, method, path, basis, coveredBy, date, evidence",
    "sources[2] (azure-storage-specs): exclusions[1] (A) needs evidence: a sentence saying why the operation needs no action",
    "sources[2] (azure-storage-specs): exclusions[2] (B) needs operationId, and no method or path, because the source matches by operation id",
    "sources[2] (azure-storage-specs): exclusions[2] (B) has basis guess; expected one of covered-by, live-ignored, live-rejected, parity-page",
    "sources[2] (azure-storage-specs): exclusions[2] (B) needs date, the day the basis was established, as YYYY-MM-DD",
    "sources[2] (azure-storage-specs): exclusions[3] (C) needs coveredBy, the covering corpus operation as <plane>/<id> with a configured plane, when its basis is covered-by",
    "sources[2] (azure-storage-specs): exclusions[4] (D) has coveredBy, which only basis covered-by takes",
    "sources[2] (azure-storage-specs): exclusions[5] (Service_GetStatistics) repeats exclusions[0]: both exclude Service_GetStatistics",
    "sources[2] (azure-storage-specs): exclusions[6] is not an object",
    "sources[3] (fabric-docs-table-apis): exclusions[0] (X) needs method (one of GET, PUT, POST, PATCH, DELETE, HEAD) and a path starting with /, and no operationId, because the source matches by path",
  ]);
});

test("two path exclusions that differ only in placeholders or case are repeats", () => {
  const problems = configurationProblems(
    variant((config) => {
      const entry = { method: "GET", path: "/common/v1/<WorkspaceID>/x", basis: "parity-page", date, evidence: "E." };
      config.sources[sourceIndex(config, "fabric-docs-table-apis")].exclusions = [entry, { ...entry, path: "/common/v1/<ws>/X" }];
    }),
  );
  assert.deepEqual(problems, ["sources[3] (fabric-docs-table-apis): exclusions[1] (GET /common/v1/<ws>/X) repeats exclusions[0]: both exclude GET /common/v1/{}/x"]);
});

test("the shipped exclusions are valid and load", () => {
  assert.deepEqual(configurationProblems(real), []);
  const config = loadConfig();
  const listed = config.sources.flatMap((source) => (source.exclusions ?? []).map((entry) => entry.basis));
  assert.ok(listed.length > 0);
  assert.ok(listed.every((basis) => ["covered-by", "live-ignored", "live-rejected", "parity-page"].includes(basis)));
});

test("the configuration digest follows which operations are excluded, not the wording or order of the entries", () => {
  const digests = configurationDigests(real);
  const storageId = "azure-storage-specs";
  const changedSources = (raw) => {
    const after = configurationDigests(raw);
    return Object.keys(digests).filter((id) => after[id] !== digests[id]);
  };
  assert.deepEqual(changedSources(variant((config) => {
    config.sources[sourceIndex(config, storageId)].exclusions.pop();
  })), [storageId]);
  assert.deepEqual(changedSources(variant((config) => {
    config.sources[sourceIndex(config, storageId)].exclusions.push({ operationId: "Blob_Query", basis: "live-rejected", date, evidence: "Rejected." });
  })), [storageId]);
  assert.deepEqual(changedSources(variant((config) => {
    const entry = config.sources[sourceIndex(config, storageId)].exclusions.find((candidate) => candidate.coveredBy);
    entry.coveredBy = "onelake/1";
  })), [storageId]);
  assert.deepEqual(changedSources(variant((config) => {
    const source = config.sources[sourceIndex(config, storageId)];
    source.exclusions.reverse();
    source.exclusions[0].evidence = "Reworded.";
    source.exclusions[0].date = "2027-01-01";
  })), []);
  assert.deepEqual(changedSources(variant((config) => {
    delete config.sources[sourceIndex(config, storageId)].exclusions;
  })), [storageId]);
  assert.deepEqual(configurationDigests(variant((config) => {
    config.sources[0].exclusions = [];
  })), digests);
});
