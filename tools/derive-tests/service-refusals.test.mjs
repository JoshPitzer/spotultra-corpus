import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { codes, fixture } from "./support/fixture.mjs";

const ruling = (extra = {}) => ({
  id: "SR-TEST-SIZE",
  operation: "fabric/4",
  member: "body:size",
  values: ["Large"],
  http_status: 400,
  error_code: "SizeRefused",
  correction: "Leave size out.",
  evidence: "The fixture's service answered 400 SizeRefused to this size.",
  reason: "The fixture's schema publishes a size its service refuses on this operation.",
  ...extra,
});

const withRuling = (extra) => (parts) => { parts.rulings.service_refusals.push(ruling(extra)); };
const derived = (corpus, id) => JSON.parse(readFileSync(corpus.derived(id), "utf8"));

test("copies a ruled refusal into its operation's document and into no other", (t) => {
  const corpus = fixture({ change: withRuling() });
  t.after(corpus.remove);
  const build = corpus.run("build");
  assert.equal(build.status, 0, build.stdout + build.stderr);
  assert.deepEqual(derived(corpus, "4").service_refusals, [{
    member: "body:size",
    values: ["Large"],
    http_status: 400,
    error_code: "SizeRefused",
    correction: "Leave size out.",
    evidence: "The fixture's service answered 400 SizeRefused to this size.",
  }]);
  assert.deepEqual(derived(corpus, "4").members.find((record) => record.member === "body:size").source, { enum_ref: 1 });
  for (const id of ["1", "2", "3"]) assert.equal(derived(corpus, id).service_refusals, undefined, id);
  assert.equal(corpus.run("check").status, 0);
});

test("fails on a refusal whose member is not an input of the operation, and on one no operation uses", (t) => {
  const misspelt = fixture({ change: withRuling({ member: "body:sise" }) });
  t.after(misspelt.remove);
  const result = misspelt.run("check");
  assert.equal(result.status, 1);
  assert.ok(codes(result).includes("service_refusal_member_missing"), result.stdout);
  const unused = fixture({ change: withRuling({ operation: "fabric/99" }) });
  t.after(unused.remove);
  assert.ok(codes(unused.run("check")).includes("ruling_unused"));
});

test("refuses a malformed refusal ruling before deriving", (t) => {
  for (const extra of [{ values: [] }, { values: ["Large", "Large"] }, { values: [{ size: "Large" }] }, { http_status: "400" }, { error_code: "" }, { correction: undefined }, { evidence: undefined }]) {
    const corpus = fixture({ change: withRuling(extra) });
    t.after(corpus.remove);
    const result = corpus.run("build");
    assert.equal(result.status, 2, JSON.stringify(extra));
    assert.match(result.stdout + result.stderr, /service_refusal_ruling_invalid/);
  }
});
