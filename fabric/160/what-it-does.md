---
plane: Fabric
spotultra_id: "160"
operation_id: Items_DeleteAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 160 — Items_DeleteAzureDatabricksStorage

## Operation

DELETE `/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a single, already-identified AzureDatabricksStorage item from a Fabric workspace. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview. By default, if the item type supports it, the item is soft-deleted — a `hardDelete` query parameter can instead force a permanent, unrecoverable deletion.

## What it returns or changes

A successful call permanently or soft-removes the identified AzureDatabricksStorage item and returns 200 OK with no response body. Setting `hardDelete` to `true` changes the deletion from recoverable (soft) to permanent; leaving it `false` or unset keeps the item recoverable if soft deletion is supported for this item type.

## Who can call it and at what scope

The effect is scoped to the single AzureDatabricksStorage item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *write* permissions for the item, with the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. A 429 response includes a `Retry-After` header. Deletion can fail if the item isn't found, if the caller lacks sufficient workspace role, if soft deletion isn't available or isn't supported for this item type, if a tenant admin has disabled the soft-deletion tenant switch, or if the item or its parent item is in a state that doesn't allow soft deletion.
