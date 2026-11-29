---
plane: Fabric
spotultra_id: "440"
operation_id: Items_CreateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Mirrored Azure Databricks Catalog item in a specified Fabric workspace. A Mirrored Azure Databricks Catalog is the Fabric item that mirrors an Azure Databricks Unity Catalog's structure into OneLake: it synchronizes catalog, schema, and table metadata, and the underlying table data is reached through OneLake shortcuts rather than being copied.

The request always requires a `displayName`. To configure what the item actually mirrors, the caller supplies either a `creationPayload` — naming the Azure Databricks `catalogName`, the `databricksWorkspaceConnectionId` to connect through, the `mirroringMode` (`Full` or `Partial`), and optionally a `storageConnectionId` — or a full `definition` (a set of definition parts). The documentation states these two are mutually exclusive: a single create request uses one or the other, not both.

Because provisioning a mirrored catalog can take time, this operation supports long running operations: a synchronous 201 response returns the created item immediately, while a 202 response means provisioning is still in progress and the caller tracks completion through the returned `Location` and `x-ms-operation-id`.

## What it returns or changes

On success this creates a new item in the workspace. A 201 response returns the created `MirroredAzureDatabricksCatalog` object, including its assigned `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. A 202 response instead returns `Location`, `x-ms-operation-id`, and `Retry-After` headers so the caller can poll for the finished item once provisioning completes.

## Who can call it and at what scope

The effect is scoped to the workspace named by `workspaceId`: the new item is created inside that workspace. The caller must have at least a *contributor* workspace role. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. `creationPayload` and `definition` cannot both be supplied in the same request. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. Common errors include `InvalidItemType` (item type is invalid), `ItemDisplayNameAlreadyInUse` (the display name is already used in the workspace), and `CorruptedPayload` (the provided payload is corrupted).
