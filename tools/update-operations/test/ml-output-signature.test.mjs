import assert from "node:assert/strict";
import test from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { liveContract } from "./support/live-operations.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const contracts = (id) => [true, false].map((generated) => liveContract(`fabric/${id}`, generated, root));
for (const id of ["480", "481", "482", "484", "485"]) {
  for (const [label, position] of [["source generation", 0], ["published contract", 1]]) {
    test(`fabric/${id} allows unnamed outputs while preserving required typed input signatures (${label})`, () => {
      let members = contracts(id)[position].response.variants.find((variant) => variant.status === 200).members;
      if (id === "482") members = members.find((member) => member.name === "value").items.members;
      const prefix = ["480", "481"].includes(id) ? "defaultVersionInfo." : "";
      const input = members.find((member) => member.name === `${prefix}inputSignature`).items.members;
      const output = members.find((member) => member.name === `${prefix}outputSignature`).items.members;
      assert.deepEqual(output.find((member) => member.name === "name"), { name: "name", type: "string", always_present: true, nullable: true });
      assert.deepEqual(input.find((member) => member.name === "name"), { name: "name", type: "string", always_present: true });
      for (const signature of [input, output]) {
        assert.deepEqual(signature.find((member) => member.name === "type"), { name: "type", type: "string", always_present: true });
        assert.deepEqual(signature.find((member) => member.name === "required"), { name: "required", type: "boolean", always_present: true });
      }
    });
  }
}
