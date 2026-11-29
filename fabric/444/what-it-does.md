---
plane: Fabric
spotultra_id: "444"
operation_id: Items_GetMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current public definition of one specific, already-identified Mirrored Azure Databricks Catalog item. The definition is the item's full configuration payload — the set of definition parts that describe how the mirror is configured — a larger and more detailed resource than the item's basic properties (its display name, mirror status, or sync details). Although it is invoked with an HTTP POST, it takes no meaningful request body and reads the existing definition; it does not create, change, or replace anything about the item.

The operation accepts an optional `format` query parameter to control the format of the returned definition. Because retrieving a definition can take time, this operation supports long running operations: a synchronous 200 response returns the definition immediately, while a 202 response means retrieval is still in progress and the caller tracks completion through the returned `Location` and `x-ms-operation-id`.

## What it returns or changes

The response is a `MirroredAzureDatabricksCatalogDefinitionResponse` containing a `definition` object made up of `parts`, each with a `path`, a `payload` (the part's content), and a `payloadType`. This is a read: no tenant state changes as a result of calling it.

## Who can call it and at what scope

The result is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`. The caller must have *read and write* permissions for the mirrored Azure Databricks catalog. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. The common error `OperationNotSupportedForItem` can be returned when the operation isn't supported for the requested item.
