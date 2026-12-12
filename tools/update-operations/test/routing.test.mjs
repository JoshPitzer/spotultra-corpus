import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { config, temporary, write } from "./support/fixture.mjs";
import { assertRoutesTellApart, placeRoute } from "../lib/corpus/routing.mjs";
import { codeUnitCompare } from "../lib/order.mjs";

const options = (flags, conditions = {}) => ({ flagValueOrder: config.routing.flagValueOrder, flagNames: ["beta", "preview"], selector: false, flagsOf: (id) => flags[id] ?? {}, conditionsOf: (id) => conditions[id] ?? [] });
const fixed = (name, value) => [{ location: "query", name, operator: "equals", value }];
const check = (routing, before) => assertRoutesTellApart(routing, { before, selectorPlane: "OneLake", operator: "equals", flagNames: ["beta", "preview"], annotation: "x-spotultra-fixed-value" });

test("turns a plain entry into a flag entry, released twin first, and keeps entries sorted", () => {
  const routing = { entries: [{ method: "GET", path: "/v1/z", plane: "Fabric", id: "9" }, { method: "GET", path: "/v1/a", plane: "Fabric", id: "1" }].sort((left, right) => codeUnitCompare(left.path, right.path)) };
  const next = placeRoute(routing, { id: "2", plane: "Fabric", method: "GET", path: "/v1/a", flags: {} }, options({ 1: { beta: "true" } }));
  assert.deepEqual(next.entries[0], { method: "GET", path: "/v1/a", plane: "Fabric", flag: "beta", options: [{ value: null, id: "2" }, { value: "true", id: "1" }] });
  const added = placeRoute(next, { id: "3", plane: "Fabric", method: "DELETE", path: "/v1/b", flags: {} }, options({}));
  assert.deepEqual(added.entries.map((entry) => entry.method), ["DELETE", "GET", "GET"]);
});

test("refuses two operations on one route with no flag or fixed query value to tell them apart", () => {
  const routing = { entries: [{ method: "GET", path: "/v1/a", plane: "Fabric", id: "1" }] };
  const next = placeRoute(routing, { id: "2", plane: "Fabric", method: "GET", path: "/v1/a", flags: {}, conditions: [] }, options({}));
  assert.throws(() => check(next, routing), /Fabric GET \/v1\/a would hold 1 and 2 with no beta or preview flag and no fixed query value \(x-spotultra-fixed-value\)/);
  const same = placeRoute(routing, { id: "2", plane: "Fabric", method: "GET", path: "/v1/a", flags: {}, conditions: fixed("resource", "a") }, options({}, { 1: fixed("resource", "a") }));
  assert.throws(() => check(same, routing), /would hold 1 and 2/);
});

test("tells two operations on one route apart by their fixed query values outside the selector plane", () => {
  const routing = { entries: [{ method: "GET", path: "/v1/a", plane: "Fabric", id: "10" }] };
  const next = placeRoute(routing, { id: "9", plane: "Fabric", method: "GET", path: "/v1/a", flags: {}, conditions: fixed("resource", "b") }, options({}, { 10: fixed("resource", "a") }));
  assert.deepEqual(next.entries, [{ method: "GET", path: "/v1/a", plane: "Fabric", selector_options: [{ id: "9", conditions: fixed("resource", "b") }, { id: "10", conditions: fixed("resource", "a") }] }]);
  check(next, routing);
  const third = placeRoute(next, { id: "11", plane: "Fabric", method: "GET", path: "/v1/a", flags: {}, conditions: fixed("resource", "c") }, options({}));
  assert.deepEqual(third.entries[0].selector_options.map((option) => option.id), ["9", "10", "11"]);
  check(third, routing);
  const replaced = placeRoute(third, { id: "10", plane: "Fabric", method: "GET", path: "/v1/b", flags: {}, conditions: fixed("resource", "a") }, options({}));
  const moved = placeRoute(replaced, { id: "11", plane: "Fabric", method: "GET", path: "/v1/b", flags: {}, conditions: fixed("resource", "c") }, options({}, { 10: fixed("resource", "a") }));
  assert.deepEqual(moved.entries.map((entry) => entry.id ?? entry.selector_options.map((option) => option.id).join()), ["9", "10,11"]);
  assert.doesNotThrow(() => check({ entries: [{ method: "GET", path: "/x", plane: "OneLake", selector_options: [{ id: "1", conditions: [] }, { id: "2", conditions: [] }] }] }, { entries: [] }));
  assert.doesNotThrow(() => check(routing, routing));
});

test("release switches own the routing vocabulary even when updater settings carry the former list", (t) => {
  const scratch = temporary("routing-switches-");
  t.after(scratch.remove);
  const settings = readJson(path.join(repositoryRoot, "tools/update-operations/config.json"));
  const upstream = readJson(path.join(repositoryRoot, settings.upstreamConfig));
  const canonical = ["ember", "opal"];
  write(scratch.directory, "refresh.json", { ...upstream, release: { ...upstream.release, switches: canonical } });
  for (const authoring of [settings.authoring, { ...settings.authoring, flagParameters: ["beta", "preview"] }]) {
    write(scratch.directory, "updater.json", {
      ...settings, authoring, upstreamConfig: path.relative(repositoryRoot, path.join(scratch.directory, "refresh.json")),
    });
    assert.deepEqual(loadConfig(path.join(scratch.directory, "updater.json")).authoring.flagParameters, canonical);
  }
  assert.deepEqual(loadConfig().authoring.flagParameters, upstream.release.switches);
});

test("serializes all three flag variants in configured priority order", () => {
  const route = { plane: "Fabric", method: "GET", path: "/v1/x" };
  const routing = { entries: [{ ...route, flag: "beta", options: [{ value: null, id: "1" }, { value: "false", id: "2" }] }] };
  const add = (settings) => placeRoute(routing, { ...route, id: "3", flags: { beta: "true" } }, { ...options({ 1: {}, 2: { beta: "false" } }), ...settings }).entries[0].options.map((item) => item.value);
  assert.deepEqual(add({}), [null, "false", "true"]);
  assert.deepEqual(add({ flagValueOrder: ["true", "false"] }), ["true", "false", null]);
});
