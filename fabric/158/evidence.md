---
plane: Fabric
spotultra_id: "158"
operation_id: Items_ListAzureDatabricksStorages
capability: azure-databricks-storages/azure-databricks-storage/list
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 158 — Items_ListAzureDatabricksStorages

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "158"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Returns a list of Azure Databricks storage items from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["get"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["get"].description`)
The `AzureDatabricksStorage` item type is described in the `ItemType` enumeration as "A OneLake-backed storage item for Azure Databricks." (`definitions["common.ItemType"]["x-ms-enum"].values[50].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/list-azure-databricks-storages

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Query parameters: `recursive` (lists items in the folder and nested folders when `true`, the default; only direct items when `false`), `rootFolderId` (filters to a specific root folder — the workspace is used if not provided), `continuationToken` (retrieves the next page of results).
Response schema: `AzureDatabricksStorages`, an object with a `value` array of `AzureDatabricksStorage` items, plus `continuationToken` and `continuationUri` when more records remain.
Each returned `AzureDatabricksStorage` item carries `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
429 Too Many Requests responses include a `Retry-After` header stating how long to wait before retrying.
Common error code: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
