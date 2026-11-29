---
plane: Fabric
spotultra_id: "233"
operation_id: Items_UpdateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

## Operation

PATCH `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the basic item-level metadata of one specific Digital Twin Builder Flow, identified by its ID, within a workspace. The request body accepts exactly two optional fields: `displayName` and `description`. Nothing else about the flow — including which Digital Twin Builder item it's linked to, its sensitivity label, or its internal pipeline logic — can be changed through this operation; the flow's actual mapping/contextualization definition is a separate resource, retrieved and replaced by other operations.

Because both fields are optional, a caller can change just the display name, just the description, or both in a single call.

## What it returns or changes

Changes tenant state: the specified flow's `displayName` and/or `description` are updated in place. The flow's `id`, `workspaceId`, `type`, and its link to the parent Digital Twin Builder item are unaffected. On success, the response is the updated `DigitalTwinBuilderFlow` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single flow identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for that specific digital twin builder flow. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. `description` is limited to 256 characters, and `displayName` must follow the naming rules for this item type. A `429` response includes a `Retry-After` header. Common errors: `ItemNotFound`, `InvalidRequest` — invalid update request.
