import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { readText } from "../lib/files.mjs";
import { loadUpstream } from "../lib/upstream/catalogue.mjs";
import { availableVersions } from "../lib/upstream/source-files.mjs";
import { config, fixtures, withTemporary, write } from "./helpers.mjs";

const gitState = { kind: "git", commit: "c0ffee", committed: "2026-11-10T00:00:00Z" };
const swaggerSource = { id: "specs", plane: "fabric", kind: "git", format: "swagger", match: "path-with-query", location: "https://example.test/{commit}/{file}", files: { glob: "*/swagger.json" }, compare: [] };
const storageSource = { id: "storage", plane: "fabric", kind: "git", format: "swagger", match: "operation-id", location: "https://example.test/{commit}/{file}", files: { list: ["blob/stable/{version}/blob.json"], version: "2026-06-06" }, compare: [] };
const docsSource = { id: "docs", plane: "fabric", kind: "git", format: "endpoint-docs", match: "path", location: "https://example.test/{commit}/{file}", files: { glob: "docs/*.md" }, bases: { "<BaseUrl>": { iceberg: "/iceberg" }, "https://onelake.table.fabric.microsoft.com": "" }, compare: [] };
const learnSource = { id: "learn", plane: "fabric", kind: "learn", format: "learn-markdown", match: "path", toc: "https://learn.example.test/toc.json", pageBase: "https://learn.example.test/rest/", compare: [] };

function swagger(paths) {
  return { swagger: "2.0", paths };
}

const operation = (operationId) => ({ operationId, responses: { 200: { description: "OK" } } });

test("swagger records carry evidence at the commit and the first of two duplicate keys wins, keeping the other as evidence", async () => {
  await withTemporary((directory) => {
    write(directory, "a/swagger.json", swagger({ "/v1/items": { get: operation("Items_List") } }));
    write(directory, "b/swagger.json", swagger({ "/v1/items/": { get: operation("Items_ListAgain") }, "/v1/other": { get: operation("Other_Get") } }));
    const records = loadUpstream(swaggerSource, gitState, directory, config);
    assert.deepEqual(records.map((record) => [record.key, record.operationId]), [["GET /v1/items", "Items_List"], ["GET /v1/other", "Other_Get"]]);
    assert.deepEqual(records[0].evidence, { file: "a/swagger.json", pointer: 'paths["/v1/items"].get', url: "https://example.test/c0ffee/a/swagger.json" });
    assert.deepEqual(records[0].duplicates, [{ file: "b/swagger.json", pointer: 'paths["/v1/items/"].get', url: "https://example.test/c0ffee/b/swagger.json" }]);
  });
});

test("a glob that matches nothing, or a source that yields nothing, fails", async () => {
  await withTemporary((directory) => {
    write(directory, "deeper/a/swagger.json", swagger({ "/v1/items": { get: operation("Items_List") } }));
    assert.throws(() => loadUpstream(swaggerSource, gitState, directory, config), /files\.glob \*\/swagger\.json matches no file/);
    write(directory, "a/swagger.json", swagger({}));
    assert.throws(() => loadUpstream(swaggerSource, gitState, directory, config), /yielded no operations/);
  });
});

test("a versioned list reads the pinned version and adds operations only in the newest later version", async () => {
  await withTemporary((directory) => {
    write(directory, "blob/stable/2026-06-06/blob.json", swagger({ "/{c}": { get: operation("Container_GetProperties") } }));
    write(directory, "blob/stable/2026-10-01/blob.json", swagger({ "/{c}": { get: operation("Container_GetProperties"), put: operation("Container_Create") } }));
    write(directory, "blob/stable/2027-02-01/blob.json", swagger({ "/{c}": { get: operation("Container_GetProperties"), delete: operation("Container_Delete") } }));
    write(directory, "blob/stable/2025-01-01/blob.json", swagger({}));
    assert.deepEqual(availableVersions(storageSource, directory), ["2026-10-01", "2027-02-01"]);
    const records = loadUpstream(storageSource, gitState, directory, config);
    assert.deepEqual(records.map((record) => [record.key, record.onlyInVersion]), [["Container_Delete", "2027-02-01"], ["Container_GetProperties", undefined]]);
  });
});

test("a missing pinned file fails", async () => {
  await withTemporary((directory) => {
    assert.throws(() => loadUpstream(storageSource, gitState, directory, config), /File not found: .*2026-06-06/);
  });
});

test("endpoint documents merge mentions of one endpoint", async () => {
  await withTemporary((directory) => {
    write(directory, "docs/iceberg-overview.md", readText(path.join(fixtures, "docs", "iceberg-table-apis-overview.md")));
    write(directory, "docs/iceberg-more.md", "    `GET <BaseUrl>/v1/config`\n");
    const records = loadUpstream(docsSource, gitState, directory, config);
    const discovery = records.find((record) => record.key === "GET /iceberg/v1/config");
    assert.deepEqual(discovery.evidence.mentions, ["https://example.test/c0ffee/docs/iceberg-more.md#L1", "https://example.test/c0ffee/docs/iceberg-overview.md#L5"]);
    assert.equal(records.length, 3);
  });
});

test("Learn pages are read from the table of contents, group pages are skipped, duplicates kept and error pages fail", async () => {
  await withTemporary((directory) => {
    const page = readText(path.join(fixtures, "learn", "widgets-get-widget.md"));
    write(directory, "toc.json", { items: [{ href: "widgets", children: [{ href: "widgets/get-widget" }, { href: "widgets/get-widget-copy" }] }, { href: "widgets" }] });
    write(directory, "pages/widgets.md", readText(path.join(fixtures, "learn", "widgets.md")));
    write(directory, "pages/widgets/get-widget.md", page);
    write(directory, "pages/widgets/get-widget-copy.md", page);
    const state = { kind: "learn", retrieved: "2026-11-14", pages: { widgets: "1", "widgets/get-widget": "2", "widgets/get-widget-copy": "3" } };
    const [record] = loadUpstream(learnSource, state, directory, config);
    assert.equal(record.key, "GET /v1.0/myorg/groups/{}/widgets/{}");
    assert.equal(record.evidence.url, "https://learn.example.test/rest/widgets/get-widget");
    assert.equal(record.evidence.sha256, "2");
    assert.deepEqual(record.duplicates.map((evidence) => evidence.page), ["widgets/get-widget-copy"]);
    write(directory, "pages/widgets/get-widget-copy.md", "<html><body>Too many requests</body></html>");
    assert.throws(() => loadUpstream(learnSource, state, directory, config), /widgets\/get-widget-copy is neither an operation page/);
  });
});
