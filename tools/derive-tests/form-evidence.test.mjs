import assert from "node:assert/strict";
import { test } from "node:test";
import { completePersons } from "../derive-value-sources/forms.mjs";

test("form evidence preserves the cap and truncates long sentences with the suffix", () => {
  const input = { name: "start", leaf: "start", section: "query_parameters", member: "query_parameters:start", descriptor: { type: "string" } };
  for (const length of [319, 320, 321]) {
    const description = "Use the hh:mm format ".padEnd(length, "x");
    const spec = { operation: { parameters: [{ name: input.name, in: "query", description }] } };
    const record = { member: input.member, kind: "person" };
    completePersons(spec, [input], [record]);
    assert.deepEqual(record.form, {
      evidence: length <= 320 ? description : description.slice(0, 317) + "...",
      named: "time-of-day-hh:mm",
    });
  }
});

test("a time takes the named form its source states, a source silent on the form leaves the contract's, and a time in the zone beside it is named only with its format", () => {
  const input = { name: "start", leaf: "start", section: "query_parameters", member: "query_parameters:start", descriptor: { type: "string", format: "date-time" } };
  const formFor = (description, descriptor = input.descriptor) => {
    const record = { member: input.member, kind: "person" };
    completePersons({ operation: { parameters: [{ name: input.name, in: "query", ...(description === undefined ? {} : { description }) }] } }, [{ ...input, descriptor }], [record]);
    return record.form;
  };
  assert.equal(formFor("The time is in UTC, using the YYYY-MM-DDTHH:mm:ssZ format.").named, "utc-YYYY-MM-DDTHH:mm:ssZ");
  assert.equal(formFor(undefined).named, "YYYY-MM-DDTHH:mm:ss-with-Z-or-offset");
  assert.equal(formFor("Provide an RFC 3339 timestamp with `Z` or a numeric UTC offset, for example, `2026-07-01T00:00:00Z`.").named, "YYYY-MM-DDTHH:mm:ss-with-Z-or-offset");
  assert.equal(formFor("When it starts.").named, "YYYY-MM-DDTHH:mm:ss-with-Z-or-offset");
  assert.equal(formFor("The schedule's start date and time in `localTimeZoneId`, for example a Monday.").named, undefined);
  assert.deepEqual(formFor("The schedule's start date and time in `localTimeZoneId`. Use `YYYY-MM-DDTHH:mm:ss` format without converting to UTC.", { type: "string" }), {
    evidence: "The schedule's start date and time in `localTimeZoneId`.",
    named: "YYYY-MM-DDTHH:mm:ss-without-Z-or-offset-in-the-zone-beside-it",
  });
  assert.equal(formFor("When it starts.", { type: "string" }), undefined);
});

test("a form is named by the whole notation its source gives, not by a part of it", () => {
  const input = { name: "value", leaf: "value", section: "query_parameters", member: "query_parameters:value", descriptor: { type: "string" } };
  const namedFor = (description) => {
    const record = { member: input.member, kind: "person" };
    completePersons({ operation: { parameters: [{ name: input.name, in: "query", description }] } }, [input], [record]);
    return record.form?.named;
  };
  assert.equal(namedFor("A list of time slots in the hh:mm format."), "time-of-day-hh:mm");
  assert.equal(namedFor("This value should follow the pattern of `d:hh:mm:ss` where d is the number of days."), "duration-d:hh:mm:ss");
  assert.equal(namedFor("The format is hh:mm:ss."), undefined);
  assert.equal(namedFor("A time of day in the format of `hh:mm`, where `hh` is the hour (from *00* to *23*) and `mm` is the minute (can only be *00* or *30*)."), "time-of-day-hh:00-or-hh:30");
  assert.equal(namedFor("The name must follow naming rules i.e., It should start with letter, only has numbers and letters or _ and is less than 100."), "letter-first-then-letters-digits-underscores");
  assert.equal(namedFor("This should be in the form of `/Tables/{optionalSchema}/{tableName}`."), "/Tables/{optionalSchema}/{tableName}");
  assert.equal(namedFor("The path must start with \"Files/\" or \"Tables/\"."), "onelake-item-path");
});
