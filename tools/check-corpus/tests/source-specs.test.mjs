import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, sourceSpec, writeFile, writeJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const otherSpec = "tools/sources/authoring/demo/actions/other.json";

const annotation = (plane, id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": plane });

describe("source-specs check", () => {
  it("passes when every index entry's spec annotates its operation once", () => {
    assert.deepEqual(checkFixture("source-specs"), []);
  });

  it("reports an index entry whose spec does not annotate its operation", () => {
    const failures = checkFixture("source-specs", (root) => {
      writeJson(root, otherSpec, { paths: { "/v1/things": { get: annotation("PowerBI", "2") } } });
      editJson(root, "index.json", (index) => {
        index.ids.fabric["2"].path = otherSpec;
        return index;
      });
    });
    assert.deepEqual(failures, [
      { code: "source_spec_operation_missing", file: "index.json", message: `fabric/2: ${otherSpec} has no operation annotated "Fabric" "2"` },
    ]);
  });

  it("reports a spec copy that annotates two operations with one plane and id", () => {
    const failures = checkFixture("source-specs", (root) =>
      editJson(root, sourceSpec, (spec) => ({ ...spec, extra: annotation("OneLake", "1") })),
    );
    assert.deepEqual(failures, [
      { code: "source_spec_operation_repeated", file: sourceSpec, message: '2 operations are annotated "OneLake" "1"' },
    ]);
  });

  it("reports a schema reference that names no definition of its spec copy, once per reference", () => {
    const failures = checkFixture("source-specs", (root) =>
      writeJson(root, otherSpec, {
        paths: {
          "/v1/others": {
            get: { responses: { 200: { schema: { $ref: "#/definitions/List" } } } },
            put: { parameters: [{ in: "body", schema: { $ref: "#/definitions/upstream.Item" } }] },
          },
        },
        definitions: {
          List: { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/upstream.Item" } } } },
          Item: { type: "object" },
        },
      }),
    );
    assert.deepEqual(failures, [
      { code: "source_spec_reference_unresolved", file: otherSpec, message: '"#/definitions/upstream.Item" names no definition of the spec copy' },
    ]);
  });

  it("reports a schema reference in a spec copy that has no definitions", () => {
    const failures = checkFixture("source-specs", (root) =>
      writeJson(root, otherSpec, { paths: { "/v1/others": { get: { responses: { 200: { schema: { $ref: "#/definitions/List" } } } } } } }),
    );
    assert.deepEqual(failures, [
      { code: "source_spec_reference_unresolved", file: otherSpec, message: '"#/definitions/List" names no definition of the spec copy' },
    ]);
  });

  it("reports a spec copy that does not parse", () => {
    const failures = checkFixture("source-specs", (root) => writeFile(root, otherSpec, "{"));
    assert.deepEqual(failures, [{ code: "source_spec_invalid", file: otherSpec, message: "does not parse as JSON" }]);
  });
});
