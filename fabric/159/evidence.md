---
plane: Fabric
spotultra_id: "159"
operation_id: Items_CreateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/create
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 159 — Items_CreateAzureDatabricksStorage

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "159"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Creates an AzureDatabricksStorage in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].description`)
Common error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/create-azure-databricks-storage

To create an AzureDatabricksStorage with a public definition, the AzureDatabricksStorage definition article is referenced.
Limitations: the workspace must be on a supported Fabric capacity to create an AzureDatabricksStorage.
Supported Microsoft Entra identities: User; Service principal and Managed identities.
Request body (`CreateAzureDatabricksStorageRequest`): `displayName` (required, must follow item-type naming rules), `description` (optional, maximum 256 characters), `folderId` (optional — if omitted the item is created with the workspace as its folder), `definition` (optional `AzureDatabricksStorageDefinition`), `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the new `AzureDatabricksStorage` object (`id`, `displayName`, `description`, `type`, `workspaceId`); 202 Accepted indicates provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests responses include a `Retry-After` header.

## Upstream change

The spec copy was brought to `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `AzureDatabricksStorageV1`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.
