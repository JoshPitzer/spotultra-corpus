import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export const sourceSpec = "tools/sources/authoring/demo/actions/demo.json";

export const cards = ["what-it-does", "when-to-use", "use-cases", "search-terms", "evidence", "disambiguation"];

const stateList = {
  variants: [
    {
      status: 200,
      root: { type: "object" },
      members: [
        {
          name: "value",
          type: "array",
          always_present: true,
          items: {
            type: "object",
            members: [
              { name: "id", type: "string", always_present: true, format: "uuid" },
              { name: "state", type: "string", always_present: true, enum_ref: 1 },
            ],
          },
        },
      ],
    },
  ],
};

const requestParameters = (...names) => ({ members: names.map((name) => ({ name, type: "string", required: true })) });

const operations = [
  {
    plane: "fabric",
    name: "Fabric",
    id: "1",
    operation: "Things_List",
    selector: { flag: "beta", value: null },
    capability: "things/thing/list",
    method: "GET",
    path: "/v1/things",
    query: "",
    write: false,
    response: stateList,
  },
  {
    plane: "fabric",
    name: "Fabric",
    id: "2",
    operation: "Things_ListBeta",
    selector: { flag: "beta", value: "true" },
    capability: "things/thing/list-beta",
    method: "GET",
    path: "/v1/things",
    query: "?beta=true",
    write: false,
    query_parameters: { members: [{ name: "beta", type: "boolean", required: true }] },
    response: stateList,
  },
  {
    plane: "power-bi",
    name: "PowerBI",
    id: "1",
    operation: "Widgets_Update",
    capability: "widgets/widget/update",
    method: "PATCH",
    path: "/v1.0/myorg/widgets/{widgetId}",
    query: "",
    write: true,
    path_parameters: requestParameters("widgetId"),
    body: {
      required: true,
      root: { type: "object" },
      members: [
        { name: "settings", type: "object", required: false, members: [{ name: "mode", type: "string", required: true, enum_ref: 2 }] },
        { name: "options.level", type: "string", required: false, enum_ref: 2 },
      ],
    },
    response: { variants: [{ status: 200 }] },
    directory: [{ member: "path_parameters:widgetId", instruction: "Use the widget." }],
  },
  {
    plane: "onelake",
    name: "OneLake",
    id: "1",
    operation: "Path_Read",
    selector: { conditions: [{ location: "query", name: "resource", operator: "absent" }] },
    capability: "paths/path/read",
    method: "GET",
    path: "/{workspace}/{item}",
    query: "",
    write: false,
    path_parameters: requestParameters("workspace", "item"),
    response: { variants: [{ status: 200 }] },
  },
  {
    plane: "onelake",
    name: "OneLake",
    id: "2",
    operation: "Path_List",
    selector: { conditions: [{ location: "query", name: "resource", operator: "equals", value: "filesystem" }] },
    query_parameters: { members: [{ name: "resource", type: "string", required: true, fixed_value: "filesystem" }] },
    capability: "paths/path/list",
    method: "GET",
    path: "/{workspace}/{item}",
    query: "?resource=filesystem",
    write: false,
    path_parameters: requestParameters("workspace", "item"),
    response: { variants: [{ status: 200 }] },
  },
  {
    plane: "kusto",
    name: "Kusto",
    id: "1",
    operation: "Statement_Run",
    capability: "statements/statement/run",
    method: "GET",
    path: "/v1/statements",
    query: "",
    write: false,
    host: "{serviceUri}",
    host_parameters: requestParameters("serviceUri"),
    response: { variants: [{ status: 200 }] },
  },
  {
    plane: "microsoft-graph",
    name: "Graph",
    id: "1",
    operation: "Directory_List",
    capability: "directory/principals/list",
    method: "GET",
    path: "/v1.0/principals",
    query: "",
    write: false,
    response: { variants: [{ status: 200 }] },
  },
];

const literalHost = "api.example.test";

const hostOf = (operation) => operation.host ?? literalHost;

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

const header = (operation, document) => ({
  document,
  plane: operation.name,
  spotultra_id: operation.id,
});

const cardQuery = (operation) => (operation.query.startsWith("?beta") ? operation.query : "");

const card = (operation, document) =>
  [
    "---",
    `plane: ${operation.name}`,
    `spotultra_id: "${operation.id}"`,
    `operation_id: ${operation.operation}`,
    `capability: ${operation.capability}`,
    `method: ${operation.method}`,
    `path: ${operation.path}${cardQuery(operation)}`,
    `host: ${hostOf(operation)}`,
    `is_write: ${operation.write}`,
    `document: ${document}`,
    "---",
    "",
    `# ${operation.name} ${operation.id}`,
    "",
    `Source: \`${sourceSpec}\`. Example tenant 00000000-0000-0000-0000-000000000000.`,
    "",
  ].join("\n");

function operationFiles(operation) {
  const folder = `${operation.plane}/${operation.id}`;
  const contract = {
    ...header(operation, "operation-contract"),
    operation: operation.operation,
    selector: operation.selector,
    method: operation.method,
    path: operation.path,
    host: hostOf(operation),
    execution_identity: "either",
    ...(operation.host_parameters === undefined ? {} : { host_parameters: operation.host_parameters }),
    ...(operation.path_parameters === undefined ? {} : { path_parameters: operation.path_parameters }),
    ...(operation.query_parameters === undefined ? {} : { query_parameters: operation.query_parameters }),
    ...(operation.body === undefined ? {} : { body: operation.body }),
    response: operation.response,
  };
  return {
    [`${folder}/operation-contract/operation-contract.json`]: json(contract),
    [`${folder}/operation-contract/operation-contract-value-directory.json`]: json({
      ...header(operation, "operation-contract-value-directory"),
      members: operation.directory ?? [],
    }),
    [`${folder}/operation-contract/operation-contract-value-source.json`]: json({
      ...header(operation, "operation-contract-value-source"),
      rules: "value-source-rules.json",
      members: [],
    }),
    [`${folder}/execution-identity.json`]: json({
      ...header(operation, "operation-execution-identity"),
      operation: operation.operation,
      execution_identity: "either",
      authority: [{ source: sourceSpec, statement: "either" }],
    }),
    ...Object.fromEntries(cards.map((document) => [`${folder}/${document}.md`, card(operation, document)])),
  };
}

const indexIds = () => {
  const ids = { fabric: {}, "power-bi": {}, onelake: {}, kusto: {}, "microsoft-graph": {} };
  for (const operation of operations) ids[operation.plane][operation.id] = { path: sourceSpec, last_updated: "2026-01-01T00:00:00Z" };
  return ids;
};

const sourceOperation = (operation) => [
  `${operation.path}${operation.query}`,
  {
    [operation.method.toLowerCase()]: {
      operationId: operation.operation,
      "x-spotultra-spotultra-id": operation.id,
      "x-spotultra-plane": operation.name,
      "x-spotultra-full-path": `${operation.path}${operation.query}`,
    },
  },
];

const rootFiles = () => ({
  "index.json": json({ count: operations.length, ids: indexIds() }),
  "planning/value-source-rules.json": json({ document: "operation-contract-value-source-rules" }),
  [sourceSpec]: json({ paths: Object.fromEntries(operations.map(sourceOperation)) }),
});

const enumFiles = () => ({
  "enum/index-enum.md": [
    "# The enum register",
    "",
    "| id | Name | Type | Closed | Values | plane/ids | Members | Status |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    "| 1 | State 01 | string | false | 1 | 2 | 2 | active |",
    "| 2 | Mode 02 | string | true | 1 | 1 | 2 | active |",
    "",
  ].join("\n"),
  "enum/1/enum.json": json({ document: "enum", id: 1, name: "State 01", type: "string", closed: false, values: ["Active"] }),
  "enum/1/mapping.json": json({
    document: "enum-mapping",
    id: 1,
    usage: [
      { plane_id: "fabric/1", member: "response:value[].state" },
      { plane_id: "fabric/2", member: "response:value[].state" },
    ],
  }),
  "enum/2/enum.json": json({ document: "enum", id: 2, name: "Mode 02", type: "string", closed: true, values: ["On"] }),
  "enum/2/mapping.json": json({
    document: "enum-mapping",
    id: 2,
    usage: [
      { plane_id: "power-bi/1", member: "body:settings.mode" },
      { plane_id: "power-bi/1", member: "body:options.level" },
    ],
  }),
});

const itemFiles = () => ({
  "items/index.json": json({
    document: "item-index",
    last_id: 3,
    items: [{ id: 1, name: "widget", type: "Widget", collection: "/v1/widgets", definition_sources: [{ url: "https://example.test/widget-definition", read_on: "2026-01-01" }] }],
    retired: [{ id: 2, name: "gauge", type: "Gauge", reason: "Withdrawn." }, { id: 3, name: "dial", type: "Dial", reason: "Withdrawn." }],
  }),
  "items/definition/1/definition.json": json({
    document: "item-definition",
    id: 1,
    parts: [{ path: "widget.json", required: true, described: true }, { path: "Main/{file_name}", for_file_name_in: "mainFile", formats: ["On"] }],
    placeholders: [{ name: "file_name", pattern: "^[a-z.]+$", refused_extensions: [".bin"] }],
  }),
  "items/definition/1/evidence.md": "# Item definition 1: widget\n",
  "items/definition/1/parts/widget.json": json({ document: "item-definition-part", id: 1, members: [{ name: "mainFile", type: "string" }] }),
});

export function writeFile(root, relative, content) {
  const target = path.join(root, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}

export const writeJson = (root, relative, value) => writeFile(root, relative, json(value));

const readJson = (root, relative) => JSON.parse(readFileSync(path.join(root, relative), "utf8"));

export const editJson = (root, relative, edit) => writeJson(root, relative, edit(readJson(root, relative)));

export const editText = (root, relative, edit) =>
  writeFile(root, relative, edit(readFileSync(path.join(root, relative), "utf8")));

export function setMarker(root, key, field, marker) {
  const [plane, id] = key.split("/");
  editJson(root, "index.json", (index) => {
    index.ids[plane][id][field] = marker;
    return index;
  });
}

export const removePath = (root, relative) => rmSync(path.join(root, relative), { recursive: true, force: true });

export function createFixtureCorpus() {
  const root = mkdtempSync(path.join(os.tmpdir(), "check-corpus-"));
  const files = { ...rootFiles(), ...enumFiles(), ...itemFiles(), ...Object.assign({}, ...operations.map(operationFiles)) };
  for (const [relative, content] of Object.entries(files)) writeFile(root, relative, content);
  return root;
}

export const removeFixtureCorpus = (root) => rmSync(root, { recursive: true, force: true });
