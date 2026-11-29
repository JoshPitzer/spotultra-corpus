---
plane: Fabric
spotultra_id: "161"
operation_id: Items_GetAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/get
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 161 — Items_GetAzureDatabricksStorage

## Operation

GET `/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific AzureDatabricksStorage item, identified by its ID within a workspace. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview. Unlike listing, this call targets a single, already-identified item rather than enumerating a workspace's contents.

## What it returns or changes

The response is the `AzureDatabricksStorage` object for the identified item: its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single AzureDatabricksStorage item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read* permissions for the item, with the delegated scope Item.Read.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. A 429 response includes a `Retry-After` header. The call fails with `ItemNotFound` if the requested item doesn't exist.
