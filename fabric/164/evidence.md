---
plane: Fabric
spotultra_id: "164"
operation_id: Items_UpdateAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "164"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Overrides the definition for the specified AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].description`)
Updating the AzureDatabricksStorage's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/update-azure-databricks-storage-definition

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Path parameters: `workspaceId`, `azureDatabricksStorageId`.
Query parameter: `updateMetadata` (boolean) — when `true` and a `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateAzureDatabricksStorageDefinitionRequest`): `definition` (required, `AzureDatabricksStorageDefinition`).
Response: 200 OK indicates the definition was updated, with no response body. 202 Accepted indicates the update is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests responses include a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — operation not supported for the requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `AzureDatabricksStorageV1`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.
