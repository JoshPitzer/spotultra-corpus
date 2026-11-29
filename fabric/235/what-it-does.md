---
plane: Fabric
spotultra_id: "235"
operation_id: Items_UpdateDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overwrites the entire public definition of one specific Digital Twin Builder Flow — replacing the pipeline content that drives its mapping and contextualization (relationship) operations against a Digital Twin Builder's ontology. The new `definition` (a required `format` plus a `parts` array) is supplied wholesale in the request body; this is a replacement of the flow's pipeline logic, not an incremental edit. Updating the definition does not affect the flow's sensitivity label.

The optional `updateMetadata` query parameter controls whether a `.platform` file included among the supplied definition parts is also used to update the item's own metadata (such as its display name) at the same time as the definition is replaced.

## What it returns or changes

Changes tenant state: the identified flow's definition is replaced with the one supplied in the request. This is a long-running operation — it may complete with `200 OK` and no body, or return `202 Accepted` (with `Location`, `x-ms-operation-id`, and `Retry-After` headers) while the update is still in progress. The flow's `id`, `workspaceId`, and sensitivity label are unaffected; if `updateMetadata=true` and a `.platform` part is present, the flow's basic metadata may also change as a side effect.

## Who can call it and at what scope

The effect is scoped to the single flow identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for that specific digital twin builder flow. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. Supports long-running operations, so a `202 Accepted` response may need to be polled to completion. A `429` response includes a `Retry-After` header. Common errors: `OperationNotSupportedForItem`, `CorruptedPayload` — the provided payload is corrupted.
