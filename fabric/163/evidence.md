---
plane: Fabric
spotultra_id: "163"
operation_id: Items_GetAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 163 — Items_GetAzureDatabricksStorageDefinition

## Spec source

`tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` — the operation located by `"x-spotultra-spotultra-id": "163"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json` (spec record)

Returns the specified AzureDatabricksStorage public definition. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].summary`)
AzureDatabricksStorage item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].description`)
When you get an AzureDatabricksStorage's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the AzureDatabricksStorage. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/azuredatabricksstorage/items/get-azure-databricks-storage-definition

Supported Microsoft Entra identities: User; Service principal and Managed identities.
Path parameters: `workspaceId`, `azureDatabricksStorageId`.
Query parameter: `format` — the format of the AzureDatabricksStorage public definition (`AzureDatabricksStorageV1`); additional formats may be added over time.
Response: 200 OK returns `AzureDatabricksStorageDefinitionResponse`, containing a `definition` (`AzureDatabricksStorageDefinition`) made up of a `format` and a `parts` array, where each part has a `path`, `payload`, and `payloadType` (`InlineBase64`). 202 Accepted indicates the retrieval is in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests responses include a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — operation not supported for the requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `format` `AzureDatabricksStorageV1`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
