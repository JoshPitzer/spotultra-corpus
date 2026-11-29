import assert from "node:assert/strict";
import { cpSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { editJson, removePath } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

describe("index check", () => {
  it("passes on a sound corpus", () => {
    assert.deepEqual(checkFixture("index"), []);
  });

  it("reports an operation folder the index does not list", () => {
    const failures = checkFixture("index", (root) => cpSync(path.join(root, "fabric/1"), path.join(root, "fabric/3"), { recursive: true }));
    assert.deepEqual(codesOf(failures), ["index_folder_unlisted"]);
    assert.equal(failures[0].file, "fabric/3");
  });

  it("reports an indexed id without a folder", () => {
    const failures = checkFixture("index", (root) => removePath(root, "onelake/2"));
    assert.deepEqual(codesOf(failures), ["index_folder_missing"]);
  });

  it("reports a count that differs from the ids", () => {
    const failures = checkFixture("index", (root) => editJson(root, "index.json", (index) => ({ ...index, count: 9 })));
    assert.deepEqual(codesOf(failures), ["index_count_mismatch"]);
  });

  it("reports a source path outside the authoring specs and a missing one", () => {
    const failures = checkFixture("index", (root) =>
      editJson(root, "index.json", (index) => {
        index.ids.fabric["1"].path = "tools/rulings/value-source-rulings.json";
        index.ids.fabric["2"].path = "tools/sources/authoring/demo/actions/absent.json";
        return index;
      }),
    );
    assert.deepEqual(codesOf(failures), ["index_source_outside", "index_source_missing"]);
  });

  it("reports a plane the configuration does not know", () => {
    const failures = checkFixture("index", (root) =>
      editJson(root, "index.json", (index) => ({ ...index, ids: { ...index.ids, other: {} } })),
    );
    assert.deepEqual(codesOf(failures), ["index_plane_unknown"]);
  });

  it("reports ids that are not an object and a plane that is not an object", () => {
    const ids = checkFixture("index", (root) => editJson(root, "index.json", (index) => ({ ...index, ids: [] })));
    assert.deepEqual(ids, [{ code: "index_malformed", file: "index.json", message: "ids is not an object" }]);
    const plane = checkFixture("index", (root) => editJson(root, "index.json", (index) => ({ ...index, ids: { ...index.ids, onelake: [] } })));
    assert.deepEqual(codesOf(plane), ["index_malformed", "index_count_mismatch", "index_folder_unlisted", "index_folder_unlisted"]);
    assert.equal(plane[0].message, "ids.onelake is not an object");
  });

  it("reports an id that is not a numeric name", () => {
    const failures = checkFixture("index", (root) =>
      editJson(root, "index.json", (index) => {
        index.ids.fabric["01"] = index.ids.fabric["1"];
        index.count += 1;
        return index;
      }),
    );
    assert.deepEqual(failures, [{ code: "index_id_invalid", file: "index.json", message: "fabric/01 is not a numeric id" }]);
  });

  it("reports an entry without a string path", () => {
    const failures = checkFixture("index", (root) =>
      editJson(root, "index.json", (index) => {
        delete index.ids.onelake["2"].path;
        index.ids.onelake["1"].path = 7;
        return index;
      }),
    );
    assert.deepEqual(codesOf(failures), ["index_source_malformed", "index_source_malformed"]);
  });
});
