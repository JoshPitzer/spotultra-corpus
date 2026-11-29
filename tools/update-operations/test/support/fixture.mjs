import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadConfig } from "../../lib/config.mjs";

export const config = loadConfig();

export function write(root, relative, value) {
  const file = path.join(root, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`);
}

export function temporary(prefix) {
  const directory = mkdtempSync(path.join(os.tmpdir(), prefix));
  return { directory, remove: () => rmSync(directory, { recursive: true, force: true }) };
}

export function git(root, args) {
  return execFileSync("git", ["-C", root, "-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", ...args], { encoding: "utf8" }).trim();
}

export function commitAll(root) {
  git(root, ["add", "-A"]);
  git(root, ["commit", "-q", "-m", "fixture"]);
  return git(root, ["rev-parse", "HEAD"]);
}

export const identityTable = "## Microsoft Entra supported identities\n\n| Identity | Support |\n|-|-|\n| User | Yes |\n| [Service principal](/sp) and [Managed identities](/mi) | Yes |\n\n## Interface";

export function widgetSchema(extra = {}) {
  return {
    type: "object",
    required: ["id"],
    properties: { id: { type: "string", format: "uuid" }, displayName: { type: "string" }, state: { $ref: "#/definitions/WidgetState" }, ...extra },
  };
}

export function upstreamSwagger({ withColor = false, withNew = false } = {}) {
  const paths = {
    "/workspaces/{workspaceId}/widgets": {
      get: {
        operationId: "Widgets_ListWidgets",
        description: identityTable,
        parameters: [{ name: "workspaceId", in: "path", required: true, type: "string", format: "uuid" }],
        responses: { 200: { description: "OK", schema: { $ref: "./definitions.json#/definitions/Widgets" } } },
      },
    },
    "/workspaces/{workspaceId}/widgets/{widgetId}": {
      get: {
        operationId: "Widgets_GetWidget",
        description: identityTable,
        parameters: [
          { name: "workspaceId", in: "path", required: true, type: "string", format: "uuid" },
          { name: "widgetId", in: "path", required: true, type: "string", format: "uuid" },
        ],
        responses: { 200: { description: "OK", schema: { $ref: "./definitions.json#/definitions/Widget" } } },
      },
    },
  };
  if (withNew) {
    paths["/workspaces/{workspaceId}/widgets/{widgetId}"].delete = {
      operationId: "Widgets_DeleteWidget",
      description: identityTable.replace("| Yes |\n\n## Interface", "| No |\n\n## Interface"),
      parameters: [
        { name: "workspaceId", in: "path", required: true, type: "string", format: "uuid" },
        { name: "widgetId", in: "path", required: true, type: "string", format: "uuid" },
      ],
      responses: { 200: { description: "OK" } },
    };
  }
  const definitions = {
    Widgets: { type: "object", properties: { value: { type: "array", items: { $ref: "#/definitions/Widget" } } } },
    Widget: widgetSchema(withColor ? { color: { type: "string", enum: ["Red", "Blue"], "x-ms-enum": { name: "Color", modelAsString: true } } } : {}),
    WidgetState: { type: "string", enum: ["Active", "Inactive"], "x-ms-enum": { name: "WidgetState", modelAsString: true } },
  };
  return { swagger: { swagger: "2.0", basePath: "/v1", paths }, definitions: { definitions } };
}

export function createUpstream(cache, sourceId, versions) {
  const directory = path.join(cache, sourceId);
  mkdirSync(directory, { recursive: true });
  git(directory, ["init", "-q"]);
  const commits = versions.map((version) => {
    write(directory, "widget/swagger.json", version.swagger);
    write(directory, "widget/definitions.json", version.definitions);
    return commitAll(directory);
  });
  return { directory, commits };
}

export function recordManifest(cache, sourceId, commit) {
  const directory = path.join(cache, sourceId);
  git(directory, ["checkout", "-q", commit]);
  const committed = git(directory, ["log", "-1", "--format=%cI"]);
  write(cache, "manifest.json", { sources: { [sourceId]: { kind: "git", repository: "https://example.invalid/specs.git", ref: "main", commit, committed } } });
  return committed;
}
