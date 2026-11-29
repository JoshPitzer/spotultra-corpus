---
plane: Fabric
spotultra_id: "158"
operation_id: Items_ListAzureDatabricksStorages
capability: azure-databricks-storages/azure-databricks-storage/list
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 158 — Items_ListAzureDatabricksStorages

## Operation

GET `/v1/workspaces/{workspaceId}/azureDatabricksStorages` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of AzureDatabricksStorage items that exist in a specified Fabric workspace. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview.

By default the call lists items in the workspace and in all of its nested folders. A `recursive` query parameter can narrow this to only the items directly in a folder, and a `rootFolderId` parameter can scope the listing to a specific folder rather than the whole workspace. Because a workspace can hold many items, the operation supports pagination through a `continuationToken`.

## What it returns or changes

The response is an `AzureDatabricksStorages` object containing a `value` array of `AzureDatabricksStorage` items. Each item includes its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain beyond the current page, the response also carries a `continuationToken` and `continuationUri` for retrieving the next batch. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId` in the path — not tenant-wide. The caller must hold a *viewer* workspace role on that workspace, with the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. The service enforces a rate limit; a 429 response includes a `Retry-After` header stating how long to wait before retrying. Large result sets are paged via `continuationToken` rather than returned in a single response.
