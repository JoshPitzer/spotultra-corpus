---
plane: Fabric
spotultra_id: "457"
operation_id: Items_ListMirroredDatabases
capability: mirroring/mirrored-database/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 457 — Items_ListMirroredDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the set of mirrored database items that exist in a specified Fabric workspace. A mirrored database is a Fabric item that continuously mirrors an external database's data into OneLake; this operation surfaces the inventory of those items rather than any one item's mirroring content or status.

By default the listing is recursive: it includes mirrored databases in the workspace's root as well as in any nested folders. The `recursive` query parameter can be set to `false` to list only the items directly in a single folder, and `rootFolderId` narrows the listing to a specific folder rather than the workspace root. Results are paged; a `continuationToken` is supplied when more results remain.

This is a metadata-listing operation only — it does not report the mirroring status or table-level replication state of any of the databases it lists, and it does not return their full definitions.

## What it returns or changes

Returns a `value` array of mirrored database item objects, each with: `id`, `displayName`, `description`, `type` (`MirroredDatabase`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` object containing `oneLakeTablesPath` (the OneLake path to the mirrored tables directory), `sqlEndpointProperties` (the associated SQL endpoint's connection string, ID, and provisioning status), and `defaultSchema` (when default-schema is enabled in the item's definition). When more results exist, a `continuationToken` and `continuationUri` are included for retrieving the next page. This is a read operation; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`, not tenant-wide. The caller must have a *viewer* workspace role on that workspace. Required delegated scope: `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports pagination via `continuationToken`; large workspaces may require multiple requests to enumerate fully. A `429` response includes a `Retry-After` header indicating how long to wait before retrying. Common error: `InvalidItemType` — invalid item type. None else stated.
