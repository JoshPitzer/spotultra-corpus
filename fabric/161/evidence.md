---
plane: Fabric
spotultra_id: "161"
operation_id: Items_GetAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/get
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 161 — Items_GetAzureDatabricksStorage

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "161"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Returns the properties of the specified AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["get"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["get"].description`)
Permissions: the caller must have *read* permissions for the AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/get-azure-databricks-storage

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Path parameters: `workspaceId`, `azureDatabricksStorageId`.
Response: 200 OK returns the `AzureDatabricksStorage` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
429 Too Many Requests responses include a `Retry-After` header.
Common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
