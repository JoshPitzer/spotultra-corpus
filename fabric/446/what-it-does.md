---
plane: Fabric
spotultra_id: "446"
operation_id: Items_UpdateMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one specific, already-identified Mirrored Azure Databricks Catalog item, replacing it with a new definition supplied in the request. The caller provides a required `definition` object — a set of parts, each with a `path`, a `payload`, and a `payloadType` — and that content becomes the item's new definition, wholesale.

Because applying a new definition can take time, this operation supports long running operations: a synchronous 200 response confirms the update completed immediately, while a 202 response means the update is still in progress and the caller tracks completion through the returned `Location` and `x-ms-operation-id`.

## What it returns or changes

This is a write: it replaces the identified item's definition content entirely. A 200 response confirms completion with no response body; a 202 response instead returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the in-progress update.

## Who can call it and at what scope

The effect is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`. The caller must have *read and write* permissions for the mirrored Azure Databricks catalog. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All; updating the `AutoSync` property through the definition additionally requires Item.Execute.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. Common errors include `OperationNotSupportedForItem` and `CorruptedPayload` (the provided payload is corrupted).
