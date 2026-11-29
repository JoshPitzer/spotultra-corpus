---
plane: Fabric
spotultra_id: "162"
operation_id: Items_UpdateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/update
method: PATCH
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 162 — Items_UpdateAzureDatabricksStorage

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "162"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Updates the properties of the specified AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["patch"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["patch"].description`)
Permissions: the caller must have *read and write* permissions for the AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/update-azure-databricks-storage

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Path parameters: `workspaceId`, `azureDatabricksStorageId`.
Request body (`UpdateAzureDatabricksStorageRequest`): `displayName` (optional, must follow item-type naming rules), `description` (optional, maximum 256 characters).
Response: 200 OK returns the updated `AzureDatabricksStorage` object.
429 Too Many Requests responses include a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Upstream change

The spec copy was brought to `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
