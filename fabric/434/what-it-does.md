---
plane: Fabric
spotultra_id: "434"
operation_id: Items_DeleteMap
capability: maps/map/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 434 — Items_DeleteMap

## Operation

DELETE `/v1/workspaces/{workspaceId}/maps/{mapId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one specific Map item, identified by `mapId`, from a Fabric workspace. A Fabric Map is a geospatial visualization item that renders map layers from configured data sources; deleting it removes the item and, unless a hard delete is requested, may leave it recoverable through soft deletion if the item type supports that.

By default (no `hardDelete` parameter, or `hardDelete=false`), the Map is soft-deleted if the item type supports it. Setting `hardDelete=true` permanently deletes the Map with no possibility of recovery. This operation acts on exactly one Map, not the whole workspace's Map collection.

## What it returns or changes

Removes the identified Map item from the workspace. A successful call returns `200 OK` with no response body. There is no output payload to describe — the change is the Map's removal (soft or hard, depending on the `hardDelete` parameter) from the workspace.

## Who can call it and at what scope

The effect is scoped to the single Map identified in the path, within the workspace named by `workspaceId`. The caller must have *write* permissions for that specific Map. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Soft deletion may not be available for every scenario: possible failures include `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state). A `429` response includes a `Retry-After` header. Other common errors: `ItemNotFound` and `InsufficientWorkspaceRole`.
