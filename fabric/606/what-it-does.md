---
plane: Fabric
spotultra_id: "606"
operation_id: Items_DeleteSparkJobDefinition
capability: spark/spark-job-definition/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 606 — Items_DeleteSparkJobDefinition

## Operation

DELETE `/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific spark job definition, identified by its ID, from a workspace. It is item-scoped: only the single item named by `sparkJobDefinitionId` is affected. By default the item is soft-deleted if the item type supports soft deletion; the optional `hardDelete` query parameter, when set to `true`, permanently deletes the item so it cannot be recovered.

## What it returns or changes

A successful call returns a 200 response with no response body. The tenant-state change is the removal of the specified spark job definition item from the workspace — either as a recoverable soft delete (the default) or, when `hardDelete=true` is passed, a permanent, unrecoverable deletion.

## Who can call it and at what scope

The action is scoped to the single spark job definition identified by `sparkJobDefinitionId` within the workspace identified by `workspaceId`. The caller must have *write* permissions for that spark job definition. The required delegated scopes are SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Common errors: `ItemNotFound` (the item doesn't exist); `InsufficientWorkspaceRole` (the caller lacks sufficient workspace role); `FeatureNotAvailable` (the soft-deletion feature isn't available); `UnsupportedItemType` (soft deletion isn't supported for this item type); `TenantSwitchDisabled` (soft deletion is disabled by the tenant admin); `InvalidTargetItemStateForSoftDeletion` (the item is in an invalid state for soft deletion); `InvalidParentItemStateForSoftDeletion` (the item's parent item is not in an Active state).
