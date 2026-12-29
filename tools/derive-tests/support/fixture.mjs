import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundleDigest } from "../../derive-value-sources/omissions.mjs";

export const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "derive-value-sources.mjs");
export const HOST = "api.fabric.microsoft.com";
export const SPEC = "tools/sources/authoring/widgets/actions/widgets.json";

const uuid = (name) => ({ name, type: "string", format: "uuid" });
const text = (name) => ({ name, type: "string" });

const annotate = (id) => ({ "x-spotultra-spotultra-id": id, "x-spotultra-plane": "Fabric" });

export function contract(id, operation, method, pathTemplate, extra) {
  const names = [...pathTemplate.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  const parameters = names.length ? { path_parameters: { members: names.map((name) => ({ ...uuid(name), required: true })) } } : {};
  return { document: "operation-contract", plane: "Fabric", spotultra_id: id, operation, host: HOST, method, path: pathTemplate, ...parameters, ...extra };
}

export function register(parts, value, verb, parameters = []) {
  parts.contracts[value.spotultra_id] = value;
  parts.spec.paths[`${value.path}?${value.spotultra_id}`] = { [verb]: { ...annotate(value.spotultra_id), parameters } };
}

export function contracts() {
  return {
    1: contract("1", "List Widgets", "GET", "/v1/workspaces/{workspaceId}/widgets", {
      response: {
        variants: [{
          status: 200,
          pagination: { collection_path: "value", continuation_uri_path: "continuationUri", continuation_token_path: "continuationToken", token_query_parameter: "continuationToken" },
          members: [
            { name: "value", type: "array", items: { type: "object", members: [uuid("id"), text("displayName"), { name: "size", type: "string", enum_ref: 1 }, uuid("workspaceId")] } },
            text("continuationToken"),
            text("continuationUri"),
          ],
        }],
      },
    }),
    2: contract("2", "Get Widget", "GET", "/v1/workspaces/{workspaceId}/widgets/{widgetId}", {
      response: { variants: [{ status: 200, members: [uuid("id"), text("displayName"), { name: "size", type: "string", enum_ref: 1 }] }] },
    }),
    3: contract("3", "List Workspaces", "GET", "/v1/workspaces", {
      response: { variants: [{ status: 200, members: [{ name: "value", type: "array", items: { type: "object", members: [uuid("id"), text("displayName")] } }] }] },
    }),
    4: contract("4", "Create Widget", "POST", "/v1/workspaces/{workspaceId}/widgets", {
      body: {
        required: true,
        root: { type: "object" },
        members: [
          { name: "displayName", type: "string", required: true },
          { name: "size", type: "string", enum_ref: 1, required: false },
          { name: "enabled", type: "boolean", required: false },
        ],
      },
      response: { variants: [{ status: 201, members: [uuid("id"), text("displayName")] }] },
    }),
  };
}

export function spec() {
  const workspace = { in: "path", name: "workspaceId", required: true, type: "string", description: "The workspace ID." };
  return {
    swagger: "2.0",
    paths: {
      "/v1/workspaces": { get: { ...annotate("3"), parameters: [] } },
      "/v1/workspaces/{workspaceId}/widgets": {
        get: { ...annotate("1"), parameters: [workspace] },
        post: { ...annotate("4"), parameters: [workspace, { in: "body", name: "body", required: true, schema: { $ref: "#/definitions/CreateWidgetRequest" } }] },
      },
      "/v1/workspaces/{workspaceId}/widgets/{widgetId}": {
        get: { ...annotate("2"), parameters: [workspace, { in: "path", name: "widgetId", required: true, type: "string", description: "The widget ID." }] },
      },
    },
    definitions: {
      CreateWidgetRequest: {
        type: "object",
        properties: {
          displayName: { type: "string", description: "The widget display name. For example Sales Widget." },
          size: { type: "string" },
          enabled: { type: "boolean" },
        },
      },
    },
  };
}

export function rulings() {
  return {
    document: "operation-contract-value-source-rulings",
    names: [],
    resources: [],
    collections: [],
    members: [],
    choices: [{
      id: "CH-WIDGET-SHAPE",
      operations: ["fabric/4"],
      at: "body:",
      choose: "at_most_one",
      applies: "always",
      branches: [
        { name: "sized", members: ["body:size"], required: ["body:size"] },
        { name: "switched", members: ["body:enabled"], required: [] },
      ],
      reason: "The fixture states that a widget is created either with a size or with a switch, never both.",
    }],
    handovers: [],
    condition_resources: [],
    stated_text: [],
    list_conditions: [],
    list_reach: [],
    element_limits: [],
    match_filters: [],
    handover_contexts: [],
    record_rules: [],
    sign_in_names: [],
    value_names: [],
    service_refusals: [],
    list_names: [],
    list_history: [],
    in_kind: [],
    held_records: [],
    restated_inputs: [],
    omissions: [],
  };
}

const card = (value) => `---\nplane: ${value.plane}\nspotultra_id: "${value.spotultra_id}"\ndocument: evidence\n---\n\n# ${value.plane} ${value.spotultra_id}\n`;

const writeJson = (file, value) => {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
};

export function fixture({ change } = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), "derive-tests-"));
  const parts = { contracts: contracts(), spec: spec(), rulings: rulings(), retired: {}, cards: {} };
  if (change) change(parts);
  const entry = (id) => ({ path: SPEC, last_updated: "2026-01-01T00:00:00Z", ...(parts.retired[id] === undefined ? {} : { retired: parts.retired[id] }) });
  const ids = Object.fromEntries(Object.keys(parts.contracts).map((id) => [id, entry(id)]));
  writeJson(path.join(root, "index.json"), { generated_at: "2026-01-01T00:00:00Z", count: Object.keys(ids).length, ids: { fabric: ids } });
  writeJson(path.join(root, "items", "index.json"), { items: parts.items ?? [] });
  writeJson(path.join(root, "enum", "1", "enum.json"), { id: 1, type: "string", closed: true, values: ["Small", "Large"] });
  for (const [id, value] of Object.entries(parts.contracts)) writeJson(path.join(root, "fabric", id, "operation-contract", "operation-contract.json"), value);
  for (const [id, value] of Object.entries(parts.contracts)) writeFileSync(path.join(root, "fabric", id, "evidence.md"), parts.cards[id] ?? card(value));
  writeJson(path.join(root, SPEC), parts.spec);
  writeJson(path.join(root, "tools", "rulings", "value-source-rulings.json"), parts.rulings);
  return {
    root,
    file: (...names) => path.join(root, ...names),
    derived: (id) => path.join(root, "fabric", id, "operation-contract", "operation-contract-value-source.json"),
    run: (mode, ...extra) => run(SCRIPT, root, mode, ...extra),
    remove: () => rmSync(root, { recursive: true, force: true }),
  };
}

export function run(script, root, mode, ...extra) {
  const args = [script, "--mode", mode, "--corpus", root, "--rulings", path.join(root, "tools", "rulings", "value-source-rulings.json"), "--sources", path.join(root, "tools", "sources", "authoring"), ...extra];
  const result = spawnSync(process.execPath, args, { encoding: "utf8" });
  let json = null;
  try {
    json = result.stdout ? JSON.parse(result.stdout) : null;
  } catch {
    json = null;
  }
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, json };
}

export function snapshot(root) {
  const out = {};
  const walk = (directory) => {
    for (const entry of readdirSync(directory).sort()) {
      const full = path.join(directory, entry);
      if (statSync(full).isDirectory()) walk(full);
      else out[path.relative(root, full)] = readFileSync(full, "utf8");
    }
  };
  walk(root);
  return out;
}

export const codes = (result) => (result.json?.detail ?? []).map((failure) => failure.code);

export const retirement = (operation) => ({ removed_on: null, evidence: "The fixture no longer publishes this operation.", replaced_by: [{ operation }] });

export const bundleOf = (stated = {}) => ({ description: null, enum_values: [], enclosing_descriptions: [], operation_sentences: [], card_sentences: [], ...stated });

export const reviewedFor = (operation, stated) => ({ [operation]: bundleDigest(bundleOf(stated)) });

export const undocumented = (id, operation, member, stated) => ({
  id, operations: [operation], member, if_omitted: { documented: false },
  reviewed: reviewedFor(operation, stated),
  reason: "The fixture's text about this input states nothing about leaving it out.",
});
