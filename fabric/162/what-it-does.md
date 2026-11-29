---
plane: Fabric
spotultra_id: "162"
operation_id: Items_UpdateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/update
method: PATCH
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 162 — Items_UpdateAzureDatabricksStorage

## Operation

PATCH `/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the top-level properties — display name and description — of one already-existing AzureDatabricksStorage item, identified by its ID within a workspace. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview. It changes the item's metadata only; it does not touch the item's underlying definition content.

## What it returns or changes

Supplying `displayName` changes the item's display name, and supplying `description` changes its description (maximum 256 characters); either can be provided independently. The response, on success, is the updated `AzureDatabricksStorage` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single AzureDatabricksStorage item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for the item, with the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. A 429 response includes a `Retry-After` header. The call fails with `ItemNotFound` if the item doesn't exist, or `InvalidRequest` if the update request itself is invalid.
