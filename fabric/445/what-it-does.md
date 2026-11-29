---
plane: Fabric
spotultra_id: "445"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-azure-databricks-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 445 — Refresh_RefreshCatalogMetadata

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation triggers an on-demand refresh of the Azure Databricks catalog metadata for one specific, already-identified Mirrored Azure Databricks Catalog item. It re-synchronizes the mirrored item's view of the source catalog's schemas and tables against Azure Databricks Unity Catalog right now, rather than waiting for the item's own automatic sync cycle.

This is the manual counterpart to the item's `autoSync` setting: when automatic synchronization is disabled, schema and table changes in the source catalog are not reflected in Fabric until a refresh like this one is triggered; when automatic synchronization is enabled, this operation still lets the caller force an immediate refresh rather than waiting for the periodic sync. Because a metadata refresh can take time, this operation supports long running operations: a synchronous 200 response confirms completion immediately, while a 202 response means the refresh is still in progress and the caller tracks completion through the returned `Location` and `x-ms-operation-id`.

## What it returns or changes

This is a write: it updates the identified item's mirrored metadata (its synchronized view of the source catalog's schemas and tables) to match the current state of the Azure Databricks catalog. A 200 response confirms completion with no response body; a 202 response instead returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the in-progress refresh.

## Who can call it and at what scope

The effect is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`. The caller must have *contributor* or higher workspace role. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. Common errors include `OperationNotSupportedForItem` and `CorruptedPayload` (the provided payload is corrupted).
