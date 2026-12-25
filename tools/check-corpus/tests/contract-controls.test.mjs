import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const contractPath = "power-bi/1/operation-contract/operation-contract.json";
const credential = { mode: "opaque_binding", max_decoded_bytes: 64 };
const check = (change) => checkFixture("contract-controls", (root) => editJson(root, contractPath, (contract) => ({ ...contract, body: change(structuredClone(contract.body)) })));
const level = (body) => body.members.find((member) => member.name === "options.level");

describe("contract-controls check", () => {
  it("passes wrappers, discriminators and member groups that name body members off any credential path", () => {
    assert.deepEqual(check((body) => ({
      ...body,
      required_wrappers: [{ path: "settings", when: "parent_present" }, { path: "options.level", when: "parent_present" }],
      discriminators: [{ path: "options.level", ownership: "person_owned", branches: [{ value: "On", members: [], required: [] }] }],
      member_groups: [{ members: ["settings", "options"], choose: "exactly_one" }],
    })), []);
  });

  it("accepts siblings under the same nested parent", () => {
    assert.deepEqual(check((body) => ({
      ...body,
      members: [...body.members, { name: "options.mode", type: "string", required: false }],
      member_groups: [{ members: ["options.level", "options.mode"], choose: "exactly_one" }],
    })), []);
  });

  it("preserves the text and order of control diagnostics", () => {
    const failures = check((body) => {
      level(body).credential_input = credential;
      return {
        ...body,
        required_wrappers: [{ path: "settings", when: "always" }, { path: "missing{path}" }],
        member_groups: [{ members: ["settings", "options.level", "settings"], choose: "either" }],
      };
    });
    const shape = 'member_groups ["settings","options.level","settings"]';
    assert.deepEqual(failures.map(({ message }) => message), [
      'required_wrappers "missing{path}" names no body member',
      `${shape} has choose "either"`,
      `${shape} needs at least 2 distinct members`,
      `${shape} are not sibling members`,
      `${shape} holds "settings", which the contract always requires`,
      `${shape} holds "settings", which the contract always requires`,
      'member_groups "options.level" is on a credential input',
    ]);
  });

  it("reports a control path that names no body member", () => {
    assert.deepEqual(codesOf(check((body) => ({ ...body, required_wrappers: [{ path: "settings.other", when: "parent_present" }] }))), ["contract_control_unresolved"]);
    assert.deepEqual(codesOf(check((body) => ({ ...body, member_groups: [{ members: ["settings", "other"], choose: "exactly_one" }] }))), ["contract_control_unresolved"]);
  });

  it("reports a wrapper, a discriminator or a member group on a credential input, which Spotultra MCP refuses to load", () => {
    const secret = (body) => { level(body).credential_input = credential; return body; };
    assert.deepEqual(codesOf(check((body) => ({ ...secret(body), required_wrappers: [{ path: "options.level", when: "parent_present" }] }))), ["contract_control_on_credential"]);
    assert.deepEqual(codesOf(check((body) => ({ ...secret(body), discriminators: [{ path: "options", ownership: "person_owned", branches: [{ value: "On", members: [], required: [] }] }] }))), ["contract_control_on_credential"]);
    assert.deepEqual(codesOf(check((body) => ({ ...secret(body), member_groups: [{ members: ["settings", "options.level"], choose: "exactly_one" }] }))), ["contract_member_group_invalid", "contract_control_on_credential"]);
  });

  it("reports a member group with an unknown choice, too few or repeated members, members of different objects, or a member the contract always requires", () => {
    const group = (members, choose = "exactly_one", extra = (body) => body) => codesOf(check((body) => ({ ...extra(body), member_groups: [{ members, choose }] })));
    assert.deepEqual(group(["settings", "options"], "either"), ["contract_member_group_invalid"]);
    assert.deepEqual(group(["settings", "options"], "at_most_one"), []);
    assert.deepEqual(group(["settings"]), ["contract_member_group_invalid"]);
    assert.deepEqual(group(["settings", "settings"]), ["contract_member_group_invalid"]);
    assert.deepEqual(group(["settings.mode", "options"]), ["contract_member_group_invalid"]);
    assert.deepEqual(group(["settings", "options"], "exactly_one", (body) => ({ ...body, required_wrappers: [{ path: "settings", when: "always" }] })), ["contract_member_group_invalid"]);
  });
});
