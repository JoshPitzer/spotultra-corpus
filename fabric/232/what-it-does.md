---
plane: Fabric
spotultra_id: "232"
operation_id: Items_GetDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/get
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 232 — Items_GetDigitalTwinBuilderFlow

## Operation

GET `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the basic properties of one specific Digital Twin Builder Flow item, identified by its ID, within a workspace. A Digital Twin Builder Flow is the pipeline item a Digital Twin Builder (preview) uses to run mapping and contextualization (relationship) operations against its ontology. This operation reads the flow's own item-level metadata — its name, description, and which Digital Twin Builder item it belongs to — it does not return the flow's internal pipeline logic (its definition), and it changes no tenant state.

Because both `workspaceId` and `digitalTwinBuilderFlowId` are required path parameters, the flow's identity must already be known before calling this operation — it targets exactly one item rather than searching or scanning a workspace.

## What it returns or changes

Returns a single `DigitalTwinBuilderFlow` object with `id`, `displayName`, `description`, `type` (`"DigitalTwinBuilderFlow"`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties.digitalTwinBuilderItemReference`, which identifies — by ID or by variable — the Digital Twin Builder item the flow supports. This is a read-only operation; it changes nothing.

## Who can call it and at what scope

The result is scoped to the single flow identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read* permissions for that specific digital twin builder flow. Required delegated scopes: `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. A `429` response includes a `Retry-After` header. Common error: `ItemNotFound` — the requested item was not found.
