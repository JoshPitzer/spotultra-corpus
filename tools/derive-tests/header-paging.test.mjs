import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fixture } from "./support/fixture.mjs";

// The widgets list (fabric/1) gains an Azure Storage continuation: a response header and the query
// input that takes it back, with no pagination block.
function withHeaderContinuation(parts, query = "continuation") {
  const list = parts.contracts[1];
  list.query_parameters = { members: [{ name: query, type: "string", required: false }] };
  parts.spec.paths["/v1/workspaces/{workspaceId}/widgets"].get.parameters.push({ in: "query", name: query, required: false, type: "string" });
  delete list.response.variants[0].pagination;
  list.response.variants[0].headers = { members: [{ name: "x-ms-continuation", type: "string", always_present: false }] };
}

const listPaging = (corpus) => JSON.parse(readFileSync(corpus.derived("1"), "utf8")).lists[0].paging;

test("reads a continuation response header taken back by the list's own query input as paging", (t) => {
  const corpus = fixture({ change: (parts) => withHeaderContinuation(parts) });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(listPaging(corpus), { by: "continuation", token: "header:x-ms-continuation", token_query_parameter: "continuation" });
  const check = corpus.run("check");
  assert.equal(check.status, 0, check.stdout + check.stderr);
});

test("does not page by the header when the list takes no query input of the configured name", (t) => {
  const corpus = fixture({ change: (parts) => withHeaderContinuation(parts, "marker") });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.notEqual(listPaging(corpus).token, "header:x-ms-continuation");
});
