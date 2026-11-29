import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

export const specPath = "tools/sources/authoring/demo/actions/demo.json";
export const listUrl = "https://learn.microsoft.com/en-us/rest/api/fabric/core/things/list-things";
export const deleteUrl = "https://learn.microsoft.com/en-us/rest/api/power-bi/things/delete-thing";
export const docsUrl = "https://learn.microsoft.com/en-us/fabric/area/pools";

const spec = {
  swagger: "2.0",
  paths: {
    "/v1/things": {
      get: {
        summary: "Returns a list of things the caller can access.",
        description: "This API supports [pagination](/rest/api/fabric/articles/pagination).\n\n## Required Delegated Scopes\n\nThing.Read.All",
        "x-spotultra-spotultra-id": "1",
        "x-spotultra-plane": "Fabric",
        responses: { 429: { description: "The service rate limit was exceeded for this caller." }, default: { description: "ThingNameInUse - The thing name is already in use." } },
      },
    },
    "/v1.0/myorg/things/{thingId}": {
      delete: { summary: "Deletes the specified thing from **My workspace**.", "x-spotultra-spotultra-id": "2", "x-spotultra-plane": "PowerBI" },
    },
  },
  definitions: {
    ThingState: { description: "A thing state. Additional states may be added over time." },
    Thing: { properties: { name: { description: "The thing name." } } },
  },
};

const frontMatter = (plane, id, card) => ["---", `plane: ${plane}`, `spotultra_id: "${id}"`, `document: ${card}`, "---", ""];

export const fabricEvidence = [
  ...frontMatter("Fabric", "1", "evidence"),
  "# Fabric 1 — Things_List",
  "",
  "## Spec source",
  "",
  `\`${specPath}\` — the operation located by \`"x-spotultra-spotultra-id": "1"\` on the Fabric plane.`,
  "",
  "## Documentation sources",
  "",
  `### ${listUrl}`,
  "",
  "\"Returns a list of things the caller can access. This API supports pagination.\"",
  "Interface: `GET https://api.fabric.microsoft.com/v1/things`, with a continuation token for the next page.",
  "429 Too Many Requests: \"The service rate limit was exceeded for this caller.\"",
  "Throttling: \"Thing calls are limited to fifty calls per minute for every caller.\"",
  "",
  `### ${docsUrl}`,
  "",
  "\"Custom pools must declare one default pool for the workspace configuration.\"",
  "",
].join("\n");

export const powerBiEvidence = [
  ...frontMatter("PowerBI", "2", "evidence"),
  "# PowerBI 2 — Things_Delete",
  "",
  "## Documentation sources",
  "",
  `### ${deleteUrl}`,
  "",
  "Deletes the specified thing from **My workspace**.",
  "Response: 200 OK, with no body.",
  "",
].join("\n");

export const referencePages = {
  [listUrl]: "Returns a list of things the caller can access. This API supports pagination. Thing calls are limited to fifty calls per minute for every caller of the service in the tenant.",
  [deleteUrl]: "Deletes the specified thing from My workspace.",
};

const documentation = "---\ntitle: Pools\n---\n# Pools\n\nCustom pools must declare one default pool for the workspace configuration.\n";

const identity = (source, statement) => ({
  document: "operation-execution-identity",
  authority: [{ source, source_locator: "paths", statement }],
});

export function createFixture() {
  const root = mkdtempSync(path.join(tmpdir(), "card-sources-"));
  const write = (relative, text) => {
    mkdirSync(path.dirname(path.join(root, relative)), { recursive: true });
    writeFileSync(path.join(root, relative), text);
  };
  write("corpus/index.json", JSON.stringify({ count: 2, ids: { fabric: { 1: { path: specPath } }, "power-bi": { 2: { path: specPath } } } }));
  write(`corpus/${specPath}`, JSON.stringify(spec, null, 2));
  write("corpus/fabric/1/evidence.md", fabricEvidence);
  write("corpus/fabric/1/what-it-does.md", [...frontMatter("Fabric", "1", "what-it-does"), "## What it does", "", "Lists things the caller can see.", ""].join("\n"));
  write("corpus/fabric/1/execution-identity.json", JSON.stringify(identity(specPath, "Thing.Read.All")));
  write("corpus/power-bi/2/evidence.md", powerBiEvidence);
  write("corpus/power-bi/2/execution-identity.json", JSON.stringify(identity(specPath, "Deletes the specified thing")));
  write("docs/docs/area/pools.md", documentation);
  write("reference.json", JSON.stringify(referencePages));
  return {
    root,
    corpus: path.join(root, "corpus"),
    docs: path.join(root, "docs"),
    reference: path.join(root, "reference.json"),
    read: (relative) => readFileSync(path.join(root, "corpus", relative), "utf8"),
    write: (relative, text) => write(`corpus/${relative}`, text),
    remove: () => rmSync(root, { recursive: true, force: true }),
  };
}

export function commitAll(corpus) {
  const git = (...args) => execFileSync("git", ["-C", corpus, ...args], { stdio: "pipe" });
  git("init", "-q");
  git("add", "-A");
  git("-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "commit", "-q", "-m", "fixture");
}
