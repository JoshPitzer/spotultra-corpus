---
plane: Fabric
spotultra_id: "214"
operation_id: Items_ListDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 214 — Items_ListDataflows

## Operation

GET `/v1/workspaces/{workspaceId}/dataflows` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Dataflow items that exist in one specified Fabric workspace. The caller names the workspace by its `workspaceId` in the path, and results come back as a paginated array.

By default the listing is recursive, covering items in the workspace's folder and its nested folders; setting `recursive` to false limits results to only the named folder. A `rootFolderId` can be supplied to scope the listing to a specific folder rather than the workspace root, and a `continuationToken` is used to page through results beyond the first page.

## What it returns or changes

The response is a `Dataflows` object containing a `value` array of `Dataflow` items, each of which can include `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also carries a `continuationToken` and `continuationUri` for fetching the next page. This is a read operation and changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace named by `workspaceId` in the path — this operation lists only the Dataflow items in that one workspace, not tenant-wide. The caller must have a *viewer* workspace role. Required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Both user and service principal/managed identity callers are supported.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response includes a `Retry-After` header indicating how long to wait before retrying. Results are paginated via `continuationToken`.
