import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, writeFile } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const contract = "fabric/1/operation-contract/operation-contract.json";

describe("documents check", () => {
  it("passes when every document parses and carries its expected header and identity", () => {
    assert.deepEqual(checkFixture("documents"), []);
  });

  it("reports a JSON file that does not parse, including a derived one", () => {
    const failures = checkFixture("documents", (root) => {
      writeFile(root, "power-bi/1/operation-contract/operation-contract-value-source.json", "{");
      writeFile(root, "enum/1/enum.json", "[1,");
    });
    assert.deepEqual(codesOf(failures), ["json_invalid", "json_invalid"]);
  });

  it("reports a wrong document name", () => {
    const failures = checkFixture("documents", (root) => {
      editJson(root, contract, (document) => ({ ...document, document: "contract" }));
      editJson(root, "onelake/2/execution-identity.json", (document) => ({ ...document, document: "routes" }));
      editJson(root, "enum/2/mapping.json", ({ document, ...rest }) => rest);
    });
    assert.deepEqual(codesOf(failures), ["document_header_mismatch", "document_header_mismatch", "document_header_mismatch"]);
  });

  it("reports a plane, spotultra_id or enum id that disagrees with its folder", () => {
    const failures = checkFixture("documents", (root) => {
      editJson(root, contract, (document) => ({ ...document, plane: "PowerBI" }));
      editJson(root, "onelake/2/execution-identity.json", (document) => ({ ...document, spotultra_id: "1" }));
      editJson(root, "enum/2/enum.json", (document) => ({ ...document, id: "2" }));
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file]),
      [
        ["document_identity_mismatch", contract],
        ["document_identity_mismatch", "onelake/2/execution-identity.json"],
        ["document_identity_mismatch", "enum/2/enum.json"],
      ],
    );
  });
});
