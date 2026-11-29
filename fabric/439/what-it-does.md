---
plane: Fabric
spotultra_id: "439"
operation_id: Items_ListMirroredAzureDatabricksCatalogs
capability: mirroring/mirrored-azure-databricks-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Mirrored Azure Databricks Catalog items that exist in a specified Fabric workspace. A Mirrored Azure Databricks Catalog is the Fabric item that mirrors an Azure Databricks Unity Catalog's structure into OneLake: only the catalog's schemas and tables are synchronized as metadata, and the underlying table data is reached through OneLake shortcuts rather than copied. Given a workspace ID, this operation enumerates every such item the caller can see in that workspace, rather than any single one.

By default the listing is recursive: it includes items in the workspace's root as well as items nested inside folders within the workspace. The `recursive` query parameter can be set to false to list only the items directly in a folder (the workspace root, or a folder named by `rootFolderId`) without descending into nested folders. The `rootFolderId` parameter narrows the listing to a specific folder instead of the whole workspace.

Because a workspace can contain many such items, the operation supports pagination: a response may include a `continuationToken` and `continuationUri`, and the caller supplies the `continuationToken` on a follow-up request to retrieve the next page of results.

## What it returns or changes

The response is a `MirroredAzureDatabricksCatalogs` object whose `value` array holds one entry per item. Each entry includes `id`, `displayName`, `description`, `type` (`MirroredAzureDatabricksCatalog`), `workspaceId`, `sensitivityLabel`, and a `properties` block with `catalogName` (the Azure Databricks catalog name), `databricksWorkspaceConnectionId`, `mirroringMode` (`Full` or `Partial`), `oneLakeTablesPath`, `sqlEndpointProperties` (the auto-generated SQL analytics endpoint's `id` and `connectionString`), `syncDetails` (sync `status` and `lastSyncDateTime`), `mirrorStatus` (`Mirrored` or `NotMirrored`), `autoSync` (`Enabled` or `Disabled`), and `storageConnectionId`. This is a read: no tenant state changes as a result of calling it.

## Who can call it and at what scope

Results are scoped to the workspace named by `workspaceId`; the caller sees the Mirrored Azure Databricks Catalog items it has permission to see in that workspace, not a tenant-wide listing. The caller must have at least a *viewer* workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded; it returns a `Retry-After` header stating how long to wait before retrying. The common error `InvalidItemType` can be returned for an invalid item type. No other limits are stated.
