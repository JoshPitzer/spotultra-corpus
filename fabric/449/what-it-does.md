---
plane: Fabric
spotultra_id: "449"
operation_id: Items_DeleteMirroredCatalog
capability: mirroring/mirrored-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 449 — Items_DeleteMirroredCatalog

## Operation

DELETE `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one specific Mirrored Catalog item, identified by its ID, from a specified Fabric workspace. A Mirrored Catalog mirrors an Iceberg REST Catalog's namespace and table structure into OneLake as shortcuts, without moving the underlying source data. Deleting the item removes the Fabric item and its mirroring configuration; it does not touch the source Iceberg REST Catalog itself, since mirroring never copies or takes ownership of the source data.

The call targets exactly one item at a time — the workspace and mirrored catalog IDs are both required path parameters — and there is no bulk-delete or filtered-delete variant of this operation.

## What it returns or changes

On success, the named Mirrored Catalog item is removed from the workspace, along with its auto-provisioned SQL analytics endpoint and mirroring configuration. The 200 OK response carries no response body. This is a destructive, irreversible action on the item's presence in the workspace.

## Who can call it and at what scope

The effect is scoped to the single Mirrored Catalog item named by `mirroredCatalogId` inside the single workspace named by `workspaceId`. The caller must have *write* permissions for that specific mirrored catalog. Required delegated scope is `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. A 429 response includes a `Retry-After` header. The documented common error is `ItemNotFound` when the referenced item doesn't exist.
