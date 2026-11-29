---
plane: Fabric
spotultra_id: "273"
operation_id: Items_DeleteEventSchemaSet
capability: event-schema-sets/event-schema-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 273 — Items_DeleteEventSchemaSet

## Operation

DELETE `/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific EventSchemaSet item, identified by its ID, from the specified workspace. EventSchemaSet is a Fabric item type, currently in Preview, that stores a set of event schemas. By default the item is soft-deleted if the item type supports soft deletion, meaning it may be recoverable; passing the `hardDelete` parameter as true instead permanently deletes the item, which cannot be recovered.

## What it returns or changes

On success, the targeted EventSchemaSet item is removed from the workspace: soft-deleted by default, or permanently and unrecoverably removed when `hardDelete=true` is specified. A successful response (200) has no response body beyond the success status.

## Who can call it and at what scope

This operation's effect is scoped to the workspace containing the targeted item, not tenant-wide: the caller must have a contributor or higher workspace role and must have write permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. A 429 response includes a `Retry-After` header. Errors include `ItemNotFound` (the item doesn't exist), `InsufficientWorkspaceRole` (the caller lacks sufficient workspace role), `FeatureNotAvailable` and `UnsupportedItemType` (soft deletion isn't available or isn't supported for this item type), `TenantSwitchDisabled` (soft deletion is disabled by the tenant admin), and `InvalidTargetItemStateForSoftDeletion` / `InvalidParentItemStateForSoftDeletion` (the item or its parent item is in a state that prevents soft deletion).
