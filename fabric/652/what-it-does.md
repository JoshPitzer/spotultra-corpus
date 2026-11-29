---
plane: Fabric
spotultra_id: "652"
operation_id: Items_ListWarehouseSnapshots
capability: warehouse/warehouse-snapshot/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 652 — Items_ListWarehouseSnapshots

## Operation

GET `/v1/workspaces/{workspaceId}/warehouseSnapshots` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of warehouse snapshots that exist in a given workspace. A warehouse snapshot is a point-in-time capture of a parent warehouse, exposed with its own connection string and the date and time it represents. By default the listing covers the entire workspace, including nested folders, but it can be narrowed with `rootFolderId` to a specific folder and its subfolders, and `recursive` can be set to `false` to list only the items directly inside a folder rather than descending into nested folders. Because a workspace can hold many snapshots, the results are paginated; a `continuationToken` returned in one page is passed on the next call to retrieve subsequent pages.

## What it returns or changes

The operation is read-only and changes no tenant state. It returns a `WarehouseSnapshots` object whose `value` array lists each warehouse snapshot's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` block containing the snapshot's `connectionString`, its `parentWarehouseId`, and its `snapshotDateTime`. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page.

## Who can call it and at what scope

The listing is scoped to the workspace named in the path, not tenant-wide: the caller must hold a *viewer* workspace role or higher on that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. The response is paginated, so a full listing of a workspace with many snapshots may require following the `continuationToken` across multiple calls. An InvalidItemType error is returned for invalid item type conditions.
