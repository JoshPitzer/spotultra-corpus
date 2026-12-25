---
plane: Fabric
spotultra_id: "163"
operation_id: Items_GetAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 163 — Items_GetAzureDatabricksStorageDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific, already-identified AzureDatabricksStorage item — its underlying content, expressed as a set of definition parts — rather than just its top-level properties like display name or description. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview. The sensitivity label of the item is not included in the definition returned. Leave the optional `format` parameter out: Fabric refuses `AzureDatabricksStorageV1`, the only value its specification lists. Because retrieving the definition can take time, this operation supports long-running operations.

## What it returns or changes

The response is an `AzureDatabricksStorageDefinitionResponse` containing a `definition` object, itself made up of a `format` and a `parts` array. Each part carries a `path`, a base64-encoded `payload`, and a `payloadType`. If retrieval is still in progress, the service responds 202 Accepted with `Location` and `x-ms-operation-id` headers for tracking completion. This is a read operation on the item's content; it changes no tenant state, though the spec marks it as a write-classified call because it is issued as a POST.

## Who can call it and at what scope

The result is scoped to the single AzureDatabricksStorage item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for the item, with the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. A 429 response includes a `Retry-After` header. The call fails with `OperationNotSupportedForItem` if retrieving a definition isn't supported for the item in its current state.
