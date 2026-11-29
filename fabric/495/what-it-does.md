---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of a specific mounted data factory item, replacing the underlying reference to the Azure Data Factory it points at (the `dataFactoryResourceId`, built from subscription ID, resource group, and factory name). It is a definition-level replacement, distinct from changing the item's display name or description. Updating the definition does not affect the item's sensitivity label. This is a long-running operation.

## What it returns or changes

The request body requires a `definition` object (a `MountedDataFactoryDefinition`, containing `format` and `parts`). The optional `updateMetadata` query parameter, when set to true and a `.platform` file is included in the supplied definition, causes the item's metadata to be updated from that `.platform` file's contents. On success the tenant state change is that the mounted data factory's definition is replaced with the one supplied; the call returns either 200 OK immediately or 202 Accepted with `Location`, `x-ms-operation-id`, and `Retry-After` headers if the update is still in progress and must be tracked as a long-running operation.

## Who can call it and at what scope

The effect is scoped to the single mounted data factory item named in the request within its workspace — no other items are affected. The caller must have both read and write permissions for that mounted data factory. The required delegated scopes are MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. If the operation isn't supported for the requested item, the call fails with `OperationNotSupportedForItem`; a malformed definition payload fails with `CorruptedPayload`. Because this is a long-running operation, a 202 response requires polling before the update is confirmed complete. Updating the definition explicitly does not change the item's sensitivity label.
