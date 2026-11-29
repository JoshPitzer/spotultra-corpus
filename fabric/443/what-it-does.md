---
plane: Fabric
spotultra_id: "443"
operation_id: Items_UpdateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

## Operation

PATCH `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic metadata and a limited set of mirroring properties of one specific, already-identified Mirrored Azure Databricks Catalog item. It can change the item's `displayName` and `description`, and, through a `properties` payload, can change `autoSync` (whether metadata changes in the source catalog are synchronized automatically), `mirroringMode` (`Full` or `Partial`), and `storageConnectionId`.

This is narrower than the item's full definition: the update payload does not include `catalogName` or `databricksWorkspaceConnectionId`, so which Azure Databricks catalog and workspace connection the item mirrors is not something this operation changes.

## What it returns or changes

This is a write: it changes the identified item's `displayName`, `description`, and/or the `autoSync`, `mirroringMode`, and `storageConnectionId` fields in its `properties`. A 200 response returns the full updated `MirroredAzureDatabricksCatalog` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`. The caller must have *read and write* permissions for the mirrored Azure Databricks catalog. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All; updating the `AutoSync` property additionally requires Item.Execute.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. Common errors include `ItemNotFound` and `InvalidRequest` (an invalid update request).
