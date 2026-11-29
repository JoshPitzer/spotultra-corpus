---
plane: Fabric
spotultra_id: "238"
operation_id: Items_DeleteDigitalTwinBuilder
capability: ontologies/digital-twin-builder/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 238 — Items_DeleteDigitalTwinBuilder

## Operation

DELETE `/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific Digital Twin Builder item — identified by `digitaltwinbuilderId` within the given `workspaceId` — from the workspace. By default the item is soft-deleted if the item type supports soft deletion, meaning it can potentially be recovered; passing the optional `hardDelete` query parameter as `true` instead permanently deletes the item so it cannot be recovered. The call takes no request body.

## What it returns or changes

A successful call returns `200 OK` with no response body. The tenant state change is the removal of the named Digital Twin Builder item from the workspace — either as a recoverable soft delete or, when `hardDelete=true` is passed, a permanent removal.

## Who can call it and at what scope

The write is scoped to the single named item, not the whole workspace or tenant. The caller must have *write* permissions for that digital twin builder. The required delegated scope is Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

Digital Twin Builder is a Preview item type. Common error codes include `ItemNotFound`, `InsufficientWorkspaceRole` (the user lacks a sufficient workspace role), `FeatureNotAvailable` and `UnsupportedItemType` (soft deletion not available or not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), and `InvalidTargetItemStateForSoftDeletion` / `InvalidParentItemStateForSoftDeletion` (the item or its parent item is in a state that blocks soft deletion). Service principal and managed identity callers are not supported.
