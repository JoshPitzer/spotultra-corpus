import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { readJson } from "../lib/files.mjs";
import { config, temporary, write } from "./support/fixture.mjs";
import { reconcileSelectors } from "../lib/corpus/routing.mjs";
import { createSink } from "../lib/write/sink.mjs";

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

test("updates release twins together and removes both selectors when the path splits", (t) => {
  const scratch = temporary("selector-twins-");
  t.after(scratch.remove);
  const root = scratch.directory;
  const folder = (plane, id) => path.join(root, plane, id);
  const workspace = { config, folder, index: { ids: { fabric: { 1: {}, 2: {} } } } };
  const file = (id) => path.join(folder("fabric", id), config.corpus.contract);
  const sink = createSink(root);
  for (const id of ["1", "2"]) {
    const query = id === "2" ? "?beta=true" : "";
    const contract = { plane: "Fabric", spotultra_id: id, method: "GET", path: "/things" };
    if (query) contract.query_parameters = { members: [{ name: "beta", type: "boolean", required: true }] };
    write(root, path.relative(root, file(id)), contract);
    write(root, "fabric/" + id + "/what-it-does.md", "---\npath: /things" + query + "\n---\n");
  }
  const update = () => reconcileSelectors(workspace, sink, [{ plane: "fabric", id: "2" }]);
  const read = (id) => JSON.parse(sink.read(file(id)));
  update();
  assert.deepEqual(read("1").selector, { flag: "beta", value: null });
  assert.deepEqual(read("2").selector, { flag: "beta", value: "true" });
  sink.json(file("2"), { ...read("2"), path: "/different" });
  update();
  assert.equal(read("1").selector, undefined);
  assert.equal(read("2").selector, undefined);
});

test("refuses an ambiguous OneLake pair even when the conditions use different operators", (t) => {
  const scratch = temporary("selector-overlap-");
  t.after(scratch.remove);
  const root = scratch.directory;
  const folder = (plane, id) => path.join(root, plane, id);
  const workspace = { config, folder, index: { ids: { onelake: { 1: {}, 2: {} } } } };
  const sink = createSink(root);
  for (const id of ["1", "2"]) {
    const condition = { location: "header", name: "x-action", operator: "present" };
    if (id === "2") Object.assign(condition, { operator: "equals", value: "write" });
    sink.json(path.join(folder("onelake", id), config.corpus.contract), {
      plane: "OneLake", spotultra_id: id, method: "PUT", path: "/file", selector: { conditions: [condition] },
      header_parameters: { members: [{ name: "x-action", required: true, fixed_value: "write" }] },
    });
  }
  assert.throws(() => reconcileSelectors(workspace, sink, [{ plane: "onelake", id: "2" }]), /OneLake PUT/);
});
