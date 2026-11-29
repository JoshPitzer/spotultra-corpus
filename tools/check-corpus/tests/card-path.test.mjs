import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cards, editJson, editText, sourceSpec } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const replaceInCards = (folder, from, to) => (root) =>
  cards.forEach((card) => editText(root, `${folder}/${card}.md`, (text) => text.replace(from, to)));

const fabricBeta = "fabric/2/operation-contract/operation-contract.json";

describe("card-path check", () => {
  it("passes when every card path is the contract path plus the flag the operation needs", () => {
    assert.deepEqual(checkFixture("card-path"), []);
  });

  it("reports a path that differs from the contract's in one card", () => {
    const failures = checkFixture("card-path", (root) =>
      editText(root, "power-bi/1/use-cases.md", (text) => text.replace("path: /v1.0/myorg/widgets/{widgetId}", "path: /v1.0/myorg/widgets")),
    );
    assert.deepEqual(failures, [
      {
        code: "card_path_mismatch",
        file: "power-bi/1/use-cases.md",
        message: 'path without its query is "/v1.0/myorg/widgets", the contract has "/v1.0/myorg/widgets/{widgetId}"',
      },
    ]);
  });

  it("reports a flag value that disagrees with the routing-index option and the source spec", () => {
    const failures = checkFixture("card-path", replaceInCards("fabric/2", "?beta=true", "?beta=false"));
    assert.deepEqual(codesOf(failures.slice(0, 2)), ["card_path_flag_mismatch", "card_path_source_mismatch"]);
    assert.equal(failures.length, 2 * cards.length);
    assert.equal(failures[0].message, 'query is "beta=false", the routing-index.json flag option expects "beta=true"');
    assert.equal(
      failures[1].message,
      `query is "beta=false", the release flags of x-spotultra-full-path in ${sourceSpec} are "beta=true"`,
    );
  });

  it("reports a missing flag on an operation whose contract requires one", () => {
    const failures = checkFixture("card-path", (root) => editText(root, "fabric/2/evidence.md", (text) => text.replace("?beta=true", "")));
    assert.deepEqual(codesOf(failures), ["card_path_query_mismatch", "card_path_flag_mismatch", "card_path_source_mismatch"]);
    assert.equal(failures[0].message, "query is absent, the contract's required release flag allows beta=true or beta=false");
  });

  it("reports a query on an operation whose contract has no required flag", () => {
    const failures = checkFixture("card-path", (root) =>
      editText(root, "fabric/1/what-it-does.md", (text) => text.replace("path: /v1/things", "path: /v1/things?beta=true")),
    );
    assert.deepEqual(codesOf(failures), ["card_path_query_mismatch", "card_path_flag_mismatch", "card_path_source_mismatch"]);
    assert.equal(failures[0].message, 'query is "beta=true", the contract has no required release flag');
  });

  it("reports a flag that is not one required boolean contract member", () => {
    const failures = checkFixture("card-path", (root) =>
      editJson(root, fabricBeta, (contract) => ({
        ...contract,
        query_parameters: { members: [{ name: "beta", type: "string", required: true }] },
      })),
    );
    assert.deepEqual(codesOf(failures), Array(cards.length).fill("card_path_query_mismatch"));
    assert.equal(failures[0].message, "query is \"beta=true\", the contract's required release flags are not one boolean member");
  });

  it("reports a flag value that disagrees with the source spec alone", () => {
    const failures = checkFixture("card-path", (root) =>
      editText(root, sourceSpec, (text) => text.replace('"x-spotultra-full-path": "/v1/things?beta=true"', '"x-spotultra-full-path": "/v1/things?beta=false"')),
    );
    assert.deepEqual(codesOf(failures), Array(cards.length).fill("card_path_source_mismatch"));
  });
});
