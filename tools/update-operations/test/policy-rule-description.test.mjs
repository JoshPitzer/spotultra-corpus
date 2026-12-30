import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveContract } from "./support/live-operations.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const contracts = (id) => [true, false].map((generated) => liveContract(`fabric/${id}`, generated, root));
function descriptions(members) {
  return (members ?? []).flatMap((member) => [
    ...(member.name === "description" ? [member] : []),
    ...descriptions(member.items?.members),
  ]);
}
for (const id of ["786", "787", "805", "840", "841"]) {
  for (const [label, position] of [["source generation", 0], ["published contract", 1]]) {
    test(`fabric/${id} preserves required string descriptions while allowing null responses (${label})`, () => {
      const contract = contracts(id)[position];
      const variant = contract.response.variants.find((candidate) => candidate.status === (id === "840" ? 201 : 200));
      const found = descriptions(variant.members);
      assert.equal(found.length, 1);
      assert.deepEqual(found[0], { name: "description", type: "string", always_present: true, nullable: true });
    });
    if (["805", "840", "841"].includes(id)) {
      test(`fabric/${id} request descriptions remain optional non-null strings (${label})`, () => {
        const found = descriptions(contracts(id)[position].body.members);
        assert.equal(found.length, 1);
        assert.equal(found[0].type, "string");
        assert.equal(found[0].required, false);
        assert.notEqual(found[0].nullable, true);
      });
    }
  }
}
