---
plane: Fabric
spotultra_id: "410"
operation_id: Items_ListLakehouses
capability: lakehouse/lakehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 410 — Items_ListLakehouses

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns a list of the lakehouses that exist in a specified workspace. Each entry in the list is a full lakehouse item record, not just an identifier — the caller gets the display name, description, workspace and folder placement, tags, sensitivity label, and the lakehouse-specific properties (such as the OneLake tables and files paths) for every lakehouse the caller can see in that workspace.

The result can be scoped to a single folder or, by default, to the workspace and all of its nested folders. A `rootFolderId` parameter lets the caller filter to a specific folder tree, and a `recursive` flag (true by default) controls whether nested folders are included or only the named folder.

The response is paginated: when a workspace holds more lakehouses than fit in one page, the response includes a continuation token and continuation URI, and the caller passes the token back on the next call to retrieve the next page.

## What it returns or changes

For each lakehouse, the response includes: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, and a `properties` object containing `oneLakeTablesPath`, `oneLakeFilesPath`, `defaultSchema` (only for schema-enabled lakehouses), and `sqlEndpointProperties` (the SQL endpoint's connection string, ID, and provisioning status). The `recursive` and `rootFolderId` query parameters change which lakehouses are included in the result; `continuationToken` is used to page through a large result set. This operation makes no change to tenant or workspace state — it is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request — the caller sees only the lakehouses in that workspace (and, depending on the folder parameters, in the folders within it), never lakehouses tenant-wide. The caller must hold at least the *viewer* role on the workspace, and must present the delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

The response is paginated; a caller retrieving a large number of lakehouses must follow the continuation token across multiple requests. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded. No plan or preview restrictions are stated.
