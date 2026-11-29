import assert from "node:assert/strict";
import { test } from "node:test";
import { lifecycleOf, operationLifecycle } from "../lib/upstream/lifecycle.mjs";
import { rules } from "./helpers.mjs";

test("a deprecation statement gives the date and the linked pages", () => {
  const text = "This beta API will be deprecated on **August 31, 2026**, and replaced by [here](/rest/api/fabric/x/get-y).";
  const lifecycle = lifecycleOf({ text }, rules);
  assert.equal(lifecycle.deprecated, true);
  assert.equal(lifecycle.date, "2026-08-31");
  assert.deepEqual(lifecycle.links, ["/rest/api/fabric/x/get-y"]);
});

test("the statement shapes of the committed deprecations are still operation-level", () => {
  for (const text of [
    "This beta API will be deprecated on **March 31, 2027**, and replaced by a stable version, available [here](/rest/api/fabric/environment/items/list).",
    "This API call is deprecated, use [Get Datasources](/en-us/rest/api/power-bi/datasets/get-datasources) instead.",
    "This API call is deprecated and no longer supported.",
    "This preview API will be deprecated on March 31, 2026, and replaced by a stable version.",
  ]) {
    assert.equal(lifecycleOf({ text }, rules).deprecated, true, text);
  }
});

test("a released operation that mentions its beta twin's deprecation is not deprecated", () => {
  const text = "> This API is a release version of a beta version due to be deprecated on August 31, 2026.";
  assert.equal(lifecycleOf({ text }, rules).deprecated, false);
});

test("a deprecation notice heading without an operation-level statement is a notice, not a deprecation", () => {
  const lifecycle = lifecycleOf({ text: "Gets items.\n\n## Deprecation Notice\n\nStarting March 31, 2026, the default of the `format` property changes." }, rules);
  assert.equal(lifecycle.deprecated, false);
  assert.equal(lifecycle.notice.date, "2026-03-31");
  assert.match(lifecycle.notice.statement, /^## Deprecation Notice Starting March 31, 2026/);
});

test("a deprecation notice heading over an operation-level statement deprecates the operation from that statement", () => {
  const lifecycle = lifecycleOf({ text: "## Deprecation Notice\n\nThis API will be retired on June 1, 2027." }, rules);
  assert.equal(lifecycle.deprecated, true);
  assert.equal(lifecycle.date, "2027-06-01");
  assert.match(lifecycle.statement, /^This API will be retired/);
  assert.equal(lifecycle.notice, undefined);
});

test("the deprecated flag deprecates, quoting a notice when there is one", () => {
  assert.deepEqual(lifecycleOf({ text: "", deprecatedFlag: true }, rules), { deprecated: true, preview: false, date: null, statement: "deprecated: true", links: [] });
  assert.match(operationLifecycle({ deprecated: true, description: "# Deprecation notice\nGone by May 5, 2027." }, rules).statement, /^# Deprecation notice/);
});

test("preview markers come from the release vocabulary", () => {
  assert.equal(lifecycleOf({ text: "", title: "Items_List_(preview)" }, rules).preview, true);
  assert.equal(lifecycleOf({ text: "This API is part of a Beta release." }, rules).preview, true);
  assert.equal(lifecycleOf({ text: "", title: "Items_List_(draft)" }, rules).preview, false);
});
