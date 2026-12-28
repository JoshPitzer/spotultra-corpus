import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const valueSource = "power-bi/1/operation-contract/operation-contract-value-source.json";

const refusal = { member: "body:settings.mode", values: ["Strict"], http_status: 400, error_code: "ModeRefused", correction: "Leave settings.mode out.", evidence: "The service answered 400 ModeRefused to this value." };

const refusing = (...entries) => (root) => editJson(root, valueSource, (document) => ({ ...document, service_refusals: entries }));

const shape = (message) => ({ code: "service_refusal_shape", file: valueSource, message });

describe("service-refusals check", () => {
  it("passes without refusals, and with one that names a contract member in the shape the MCP reads", () => {
    assert.deepEqual(checkFixture("service-refusals"), []);
    assert.deepEqual(checkFixture("service-refusals", refusing(refusal, { ...refusal, member: "path_parameters:widgetId", evidence: undefined })), []);
  });

  it("reports a member the operation's contract does not have", () => {
    const failures = checkFixture("service-refusals", refusing({ ...refusal, member: "body:settings.mood" }));
    assert.deepEqual(failures, [
      { code: "service_refusal_member_unknown", file: valueSource, message: "service_refusals[0].member names body:settings.mood, which the operation's contract does not have" },
    ]);
  });

  it("reports every departure from the shape, and then does not look the member up", () => {
    const { correction, ...withoutCorrection } = refusal;
    const failures = checkFixture("service-refusals", refusing(
      withoutCorrection,
      { ...refusal, status: 400 },
      { ...refusal, member: "settings.mode", values: [], http_status: "400", error_code: 7 },
      { ...refusal, member: "body:settings.mood", values: ["Strict", { mode: "Strict" }, "Strict"] },
      "Strict",
    ));
    assert.deepEqual(failures, [
      shape("service_refusals[0] lacks the key correction"),
      shape("service_refusals[1] has the unknown key status"),
      shape("service_refusals[2].member does not have the form request_address"),
      shape("service_refusals[2].values is empty"),
      shape("service_refusals[2].error_code is not text"),
      shape("service_refusals[2].http_status is not an integer"),
      shape("service_refusals[3].values[1] is not a single value"),
      shape("service_refusals[3].values[2] repeats service_refusals[3].values[0]"),
      shape("service_refusals[4] is not an object"),
    ]);
  });

  it("passes an entry whose accepted work then failed, and reports one that states both outcomes, neither, or a denied one", () => {
    const { http_status, ...unstated } = refusal;
    const accepted = { ...unstated, accepted_then_failed: true };
    assert.deepEqual(checkFixture("service-refusals", refusing(accepted)), []);
    assert.deepEqual(checkFixture("service-refusals", refusing({ ...accepted, http_status }, unstated, { ...accepted, accepted_then_failed: false })), [
      shape('service_refusals[0] does not have exactly one of the keys ["http_status","accepted_then_failed"]'),
      shape('service_refusals[1] does not have exactly one of the keys ["http_status","accepted_then_failed"]'),
      shape("service_refusals[2].accepted_then_failed is not true"),
    ]);
  });

  it("reports refusals that are not a list", () => {
    const failures = checkFixture("service-refusals", (root) => editJson(root, valueSource, (document) => ({ ...document, service_refusals: refusal })));
    assert.deepEqual(failures, [shape("service_refusals is not a list")]);
  });
});
