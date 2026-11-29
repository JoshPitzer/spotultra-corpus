import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const editRouting = (edit) => (root) => editJson(root, "routing-index.json", (routing) => ({ ...routing, entries: edit(routing.entries) }));

describe("routing check", () => {
  it("passes when every operation is reachable once under its contract route", () => {
    assert.deepEqual(checkFixture("routing"), []);
  });

  it("reports an id the index does not hold", () => {
    const failures = checkFixture(
      "routing",
      editRouting((entries) => [...entries, { method: "DELETE", path: "/v1/things", plane: "Fabric", id: "99" }]),
    );
    assert.deepEqual(codesOf(failures), ["routing_operation_unknown"]);
  });

  it("reports a duplicate route and the operation it repeats", () => {
    const failures = checkFixture("routing", editRouting((entries) => [...entries, entries[1]]));
    assert.deepEqual(codesOf(failures), ["routing_route_duplicate", "routing_operation_repeated"]);
  });

  it("reports an operation no entry reaches", () => {
    const failures = checkFixture("routing", editRouting((entries) => entries.filter((entry) => entry.plane !== "PowerBI")));
    assert.deepEqual(codesOf(failures), ["routing_operation_unreachable"]);
    assert.match(failures[0].message, /power-bi\/1/);
  });

  it("reports an entry whose route differs from the contract of the operation it names", () => {
    const failures = checkFixture(
      "routing",
      editRouting((entries) => entries.map((entry) => (entry.plane === "PowerBI" ? { ...entry, method: "PUT" } : entry))),
    );
    assert.deepEqual(codesOf(failures), ["routing_route_mismatch"]);
  });

  it("reports a selector option that names an unindexed operation", () => {
    const failures = checkFixture(
      "routing",
      editRouting((entries) =>
        entries.map((entry) =>
          entry.selector_options === undefined
            ? entry
            : { ...entry, selector_options: [...entry.selector_options, { id: "7", conditions: [] }] },
        ),
      ),
    );
    assert.deepEqual(codesOf(failures), ["routing_operation_unknown"]);
  });

  it("reports entries that are not a list", () => {
    const failures = checkFixture("routing", (root) => editJson(root, "routing-index.json", (routing) => ({ ...routing, entries: {} })));
    assert.deepEqual(failures, [{ code: "routing_malformed", file: "routing-index.json", message: "entries is not a list" }]);
  });

  it("reports entries without a known plane, a method, a path or an operation", () => {
    const failures = checkFixture(
      "routing",
      editRouting((entries) => [
        ...entries,
        { method: "GET", path: "/v1/other", plane: "Synapse", id: "1" },
        { path: "/v1/other", plane: "Fabric", id: "1" },
        { method: "GET", plane: "Fabric", id: "1" },
        { method: "GET", path: "/v1/other", plane: "Fabric", options: [] },
      ]),
    );
    assert.deepEqual(codesOf(failures), Array(4).fill("routing_entry_malformed"));
  });
});
