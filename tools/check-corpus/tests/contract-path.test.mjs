import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const editContract = (folder, edit) => (root) => editJson(root, `${folder}/operation-contract/operation-contract.json`, edit);

describe("contract-path check", () => {
  it("passes when every path's placeholders are its path parameters in order", () => {
    assert.deepEqual(checkFixture("contract-path"), []);
  });

  it("reports a renamed, reordered, missing or extra path parameter", () => {
    const failures = checkFixture("contract-path", (root) => {
      editContract("power-bi/1", (contract) => ({ ...contract, path_parameters: { members: [{ name: "widgetKey", type: "string", required: true }] } }))(root);
      editContract("onelake/1", (contract) => ({ ...contract, path_parameters: { members: [...contract.path_parameters.members].reverse() } }))(root);
      editContract("onelake/2", ({ path_parameters, ...contract }) => contract)(root);
      editContract("fabric/1", (contract) => ({ ...contract, path_parameters: { members: [{ name: "thingId", type: "string", required: true }] } }))(root);
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file, failure.message]),
      [
        [
          "contract_path_parameters_mismatch",
          "fabric/1/operation-contract/operation-contract.json",
          'path "/v1/things" has placeholders [], path_parameters has ["thingId"]',
        ],
        [
          "contract_path_parameters_mismatch",
          "power-bi/1/operation-contract/operation-contract.json",
          'path "/v1.0/myorg/widgets/{widgetId}" has placeholders ["widgetId"], path_parameters has ["widgetKey"]',
        ],
        [
          "contract_path_parameters_mismatch",
          "onelake/1/operation-contract/operation-contract.json",
          'path "/{workspace}/{item}" has placeholders ["workspace","item"], path_parameters has ["item","workspace"]',
        ],
        [
          "contract_path_parameters_mismatch",
          "onelake/2/operation-contract/operation-contract.json",
          'path "/{workspace}/{item}" has placeholders ["workspace","item"], path_parameters has []',
        ],
      ],
    );
  });
});
