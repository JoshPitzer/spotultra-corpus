---
plane: Fabric
spotultra_id: "441"
operation_id: Items_DeleteMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

## Operation

DELETE `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific, already-identified Mirrored Azure Databricks Catalog item from a Fabric workspace. A Mirrored Azure Databricks Catalog is the Fabric item that mirrors an Azure Databricks Unity Catalog's schemas and tables into OneLake as metadata, with the underlying data reached through OneLake shortcuts rather than copied; deleting the item removes that mirror and its generated SQL analytics endpoint, not the source data in Azure Databricks.

By default the item is soft-deleted if the item type supports soft deletion, meaning it may be recoverable within the tenant's retention window. Setting the `hardDelete` query parameter to `true` instead permanently deletes the item; the documentation states a hard-deleted item "cannot be recovered."

## What it returns or changes

This is a write: it removes the identified item from the workspace. A 200 response indicates the deletion completed successfully and carries no response body.

## Who can call it and at what scope

The effect is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`; it does not affect other items. The caller must have *write* permissions for the mirrored Azure Databricks catalog. The required delegated scopes are MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. Common errors include `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion`.
