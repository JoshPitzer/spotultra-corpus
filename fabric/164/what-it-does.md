---
plane: Fabric
spotultra_id: "164"
operation_id: Items_UpdateAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one already-existing AzureDatabricksStorage item, replacing its underlying content parts with the ones supplied in the request. AzureDatabricksStorage is a OneLake-backed storage item for Azure Databricks, and the item type is currently in Preview. Updating the definition does not affect the item's sensitivity label. Because applying the new definition can take time, this operation supports long-running operations.

## What it returns or changes

The request body must supply a `definition` with its `parts`, where each part carries a `path`, a base64-encoded `payload`, and a `payloadType`. Leave `definition.format` out: Fabric refuses `AzureDatabricksStorageV1`, the only value its specification lists. This replaces the item's existing definition content. An optional `updateMetadata` query parameter, when set to `true` and a `.platform` file is included among the supplied parts, also updates the item's metadata (such as display name or description) from that file's contents. A synchronous success returns 200 OK with no response body; if the update is still in progress, the service responds 202 Accepted with `Location` and `x-ms-operation-id` headers for tracking completion.

## Who can call it and at what scope

The effect is scoped to the single AzureDatabricksStorage item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for the item, with the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. A 429 response includes a `Retry-After` header. The call fails with `OperationNotSupportedForItem` if updating the definition isn't supported for the item in its current state, or `CorruptedPayload` if the supplied definition payload is corrupted.
