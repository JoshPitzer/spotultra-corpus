---
plane: Fabric
spotultra_id: "231"
operation_id: Items_DeleteDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

## Operation

DELETE `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one specific Digital Twin Builder Flow item, identified by its ID, from a workspace. A Digital Twin Builder Flow is a pipeline item used by a Digital Twin Builder (preview) to execute mapping and contextualization (relationship) operations against its ontology, so deleting a flow removes the item that runs — on demand or on a schedule — those operations; it does not delete the Digital Twin Builder item itself or its ontology data.

By default the deletion is a soft delete, if the item type supports it, meaning the item may be recoverable afterward. Setting the optional `hardDelete` query parameter to `true` makes the deletion permanent and unrecoverable.

## What it returns or changes

Removes tenant state: the identified Digital Twin Builder Flow item is deleted from the workspace (soft-deleted by default, or permanently and irrecoverably if `hardDelete=true`). A successful call returns `200 OK` with no response body. Optional parameter: `hardDelete` (boolean) — controls whether the removal is permanent.

## Who can call it and at what scope

The effect is scoped to the single flow item identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *write* permissions for that specific digital twin builder flow. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. A `429` response includes a `Retry-After` header. Common errors: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by tenant admin), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state).
