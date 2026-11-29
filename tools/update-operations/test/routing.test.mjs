import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { config, temporary, write } from "./support/fixture.mjs";
import { placeRoute } from "../lib/corpus/routing.mjs";
import { codeUnitCompare } from "../lib/order.mjs";

const options = (flags) => ({ flagValueOrder: config.routing.flagValueOrder, flagNames: ["beta", "preview"], selector: false, flagsOf: (id) => flags[id] ?? {} });

test("turns a plain entry into a flag entry, released twin first, and keeps entries sorted", () => {
  const routing = { entries: [{ method: "GET", path: "/v1/z", plane: "Fabric", id: "9" }, { method: "GET", path: "/v1/a", plane: "Fabric", id: "1" }].sort((left, right) => codeUnitCompare(left.path, right.path)) };
  const next = placeRoute(routing, { id: "2", plane: "Fabric", method: "GET", path: "/v1/a", flags: {} }, options({ 1: { beta: "true" } }));
  assert.deepEqual(next.entries[0], { method: "GET", path: "/v1/a", plane: "Fabric", flag: "beta", options: [{ value: null, id: "2" }, { value: "true", id: "1" }] });
  const added = placeRoute(next, { id: "3", plane: "Fabric", method: "DELETE", path: "/v1/b", flags: {} }, options({}));
  assert.deepEqual(added.entries.map((entry) => entry.method), ["DELETE", "GET", "GET"]);
});

test("refuses two operations on one route with no flag to tell them apart", () => {
  const routing = { entries: [{ method: "GET", path: "/v1/a", plane: "Fabric", id: "1" }] };
  assert.throws(() => placeRoute(routing, { id: "2", plane: "Fabric", method: "GET", path: "/v1/a", flags: {} }, options({})), /no beta or preview flag/);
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
