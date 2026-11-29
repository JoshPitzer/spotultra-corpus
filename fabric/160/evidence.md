---
plane: Fabric
spotultra_id: "160"
operation_id: Items_DeleteAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 160 — Items_DeleteAzureDatabricksStorage

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "160"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Deletes the specified AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["delete"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/delete-azure-databricks-storage

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Path parameters: `workspaceId`, `azureDatabricksStorageId`.
Query parameter: `hardDelete` (boolean) — when `true`, the item is permanently deleted and cannot be recovered; when `false` or omitted, the item is soft-deleted if the item type supports soft deletion.
Response: 200 OK on success, with no response body.
429 Too Many Requests responses include a `Retry-After` header.
Common error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for the item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.
