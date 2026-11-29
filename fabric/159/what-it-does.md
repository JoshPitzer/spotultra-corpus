---
plane: Fabric
spotultra_id: "159"
operation_id: Items_CreateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/create
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 159 — Items_CreateAzureDatabricksStorage

## Operation

POST `/v1/workspaces/{workspaceId}/azureDatabricksStorages` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new AzureDatabricksStorage item, a OneLake-backed storage item for Azure Databricks, in the specified Fabric workspace. The item type is currently in Preview. A `displayName` is required in the request body; the item can optionally be created with a description, placed into a specific folder, given a public definition (its underlying content parts), and assigned sensitivity label settings.

Because provisioning can take time, this operation supports long-running operations: the service can respond immediately with the created item, or accept the request and report progress asynchronously through an operation ID.

## What it returns or changes

A successful synchronous creation (201 Created) returns the new `AzureDatabricksStorage` object, including its generated `id`, `displayName`, `description`, `type`, and `workspaceId`. If provisioning is still in progress, the service responds 202 Accepted with `Location` and `x-ms-operation-id` headers for tracking completion, and a `Retry-After` header. The `folderId` parameter changes which folder the item is placed in (the workspace root by default); the `definition` parameter changes whether the item is created with a public definition already in place rather than empty.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` in the path — not tenant-wide. The caller must hold a *contributor* workspace role on that workspace, with the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The item type is in Preview. The workspace must be on a supported Fabric capacity to create an AzureDatabricksStorage item. A 429 response includes a `Retry-After` header. Creation can fail with errors such as an invalid item type, a display name already in use, a corrupted definition payload, or the workspace's item limit being exceeded.
