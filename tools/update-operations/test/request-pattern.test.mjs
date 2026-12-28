import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const config = loadConfig();
const index = read("index.json");
const directories = { Fabric: "fabric", PowerBI: "power-bi" };

const localTime = {
  takes: ["2027-12-01T09:00:00", "2028-02-29T09:00:00", "2027-01-31T23:59:59"],
  refuses: ["2027-12-01T09:00:00+09:00", "2027-13-01T09:00:00", "2027-02-31T09:00:00", "2027-02-29T09:00:00", "2027-04-31T09:00:00", "2027-12-01 09:00"],
};
const zoned = "2027-12-01T09:00:00Z";
const zonedTime = { ...localTime, takes: [...localTime.takes, zoned] };
const unzonedTime = { ...localTime, refuses: [...localTime.refuses, zoned] };
const scheduleTime = { takes: ["00:00", "07:31", "23:59"], refuses: ["24:00", "7:30", "07:60", "07:30:00"] };
const refreshTime = { takes: ["00:00", "07:30", "23:00"], refuses: ["09:15", "24:00", "7:30", "07:30:00"] };
const windowsZone = { takes: ["UTC", "W. Europe Standard Time"], refuses: ["Europe/Zurich", "Etc/UTC", ""] };
const itemName = (longest) => ({ longest, takes: ["a", "Sales_2026"], refuses: ["tb twin", "1a", "_a", "a-b", ""] });

const environmentSchedules = ["884", "894"];
const schedules = ["197", "209", "212", "222", "224", "372", "375", "417", "419", "798", "816", ...environmentSchedules];

const cases = [
  ...schedules.map((id) => ({ plane: "Fabric", id, names: ["configuration.startDateTime", "configuration.endDateTime"], returned: "date-time", ...(environmentSchedules.includes(id) ? unzonedTime : zonedTime) })),
  ...schedules.map((id) => ({ plane: "Fabric", id, names: ["configuration.times"], ...scheduleTime })),
  ...["798", "816"].map((id) => ({ plane: "Fabric", id, names: ["configuration.localTimeZoneId"], ...windowsZone })),
  ...["103", "109", "155", "176", "182"].map((id) => ({ plane: "PowerBI", id, names: ["value.times"], ...refreshTime })),
  { plane: "Fabric", id: "237", names: ["displayName"], ...itemName(89) },
  ...["528", "531"].map((id) => ({ plane: "Fabric", id, names: ["displayName"], ...itemName(99) })),
];

function contracts(plane, id) {
  const directory = directories[plane];
  const published = read(`${directory}/${id}/operation-contract/operation-contract.json`);
  const source = read(index.ids[directory][id].path);
  const found = findOperation(source, plane, id, config.authoring.operationKeys);
  const generated = generateContract({ definitions: source.definitions, operation: found.operation, method: found.method, plane, id, executionIdentity: published.execution_identity, rules: config.contract });
  return { source: generated, published };
}

for (const { plane, id, names, returned, longest, takes, refuses } of cases) for (const [label, contract] of Object.entries(contracts(plane, id))) {
  test(`${plane} ${id} takes the written form its source or the service asks for, and leaves the reply as declared (${label})`, () => {
    for (const name of names) {
      const member = contract.body.members.find((entry) => entry.name === name);
      const sent = member.items ?? member;
      assert.equal(sent.format, undefined);
      assert.equal(sent.max_length, longest);
      const accepted = new RegExp(sent.pattern, "u");
      for (const value of takes) assert.ok(accepted.test(value), value);
      for (const value of refuses) assert.equal(accepted.test(value), false, value);
      const reply = contract.response?.variants[0].members?.find((entry) => entry.name === name);
      assert.equal(reply?.format, returned);
      assert.equal(reply?.pattern, undefined);
    }
  });
}

test("a rename that the service takes with a space holds no rule for the name", () => {
  for (const contract of Object.values(contracts("Fabric", "240"))) assert.equal(contract.body.members.find((member) => member.name === "displayName").pattern, undefined);
});

for (const id of ["32", "34"]) for (const [label, contract] of Object.entries(contracts("Fabric", id))) {
  test(`Fabric ${id} does not promise a source item for every deployment step (${label})`, () => {
    const steps = contract.response.variants.find((variant) => variant.status === 200).members.find((member) => member.name === "executionPlan.steps");
    assert.equal(steps.items.members.find((member) => member.name === "sourceAndTarget.sourceItemId").always_present, false);
  });
}

for (const id of ["230", "393"]) for (const [label, contract] of Object.entries(contracts("Fabric", id))) {
  test(`Fabric ${id} asks for exactly one of a definition and a creation payload (${label})`, () => {
    assert.deepEqual(contract.body.member_groups, [{ members: ["definition", "creationPayload"], choose: "exactly_one" }]);
  });
}
