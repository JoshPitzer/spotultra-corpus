---
plane: Fabric
spotultra_id: "489"
operation_id: Items_ListMountedDataFactories
capability: data-factory/mounted-data-factory/list
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 489 — Items_ListMountedDataFactories

## Operation

GET `/v1/workspaces/{workspaceId}/mountedDataFactories` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the mounted data factory items that exist in a specified Fabric workspace. A mounted data factory is a Fabric item that represents an already-existing Azure Data Factory attached into a workspace so that it appears alongside other Fabric items.

The caller supplies the workspace ID and receives back the mounted data factories found there. By default the listing covers the entire folder hierarchy of the workspace, but the caller can narrow the results to a single folder, or filter to a specific root folder, using optional query parameters. The response supports pagination for workspaces that hold a large number of mounted data factories.

## What it returns or changes

Each entry in the returned list is a mounted data factory item, with fields such as `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. The `recursive` parameter controls whether nested folders are included (default true) or only the immediate folder (false). The `rootFolderId` parameter scopes the listing to a specific folder instead of the workspace root. The `continuationToken` parameter is used to retrieve subsequent pages when the result set is paginated.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request — the caller sees only the mounted data factories in that workspace, not a tenant-wide listing. The caller must hold at least the viewer workspace role for that workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

This API supports pagination via `continuationToken`/`continuationUri` for large result sets. The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header indicating how long to wait before retrying. No preview, beta, or plan-tier restriction is stated in the spec or documentation.
