---
plane: Fabric
spotultra_id: "234"
operation_id: Items_GetDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retrieves the full public definition of one specific Digital Twin Builder Flow — the actual pipeline content that drives its mapping and contextualization (relationship) operations against a Digital Twin Builder's ontology. Where the basic get operation returns only the flow's item-level metadata (name, description, parent reference), this operation returns the definition itself: the structured payload the flow executes. The sensitivity label applied to the flow is explicitly not part of the returned definition.

This is a long-running operation issued as an HTTP POST rather than a GET, because retrieving and packaging a definition can take time; the call may complete immediately or return a 202-in-progress response that must be polled to completion.

## What it returns or changes

Returns a `DigitalTwinBuilderFlowDefinitionResponse` containing a `definition` object made up of an optional `format` and a `parts` array. Each part has a `path`, a `payload` (the content, typically inline base64), and a `payloadType`. The optional `format` query parameter can request a specific definition format. This operation reads the flow's definition; it does not itself alter the flow.

## Who can call it and at what scope

The result is scoped to the single flow identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for that specific digital twin builder flow (a higher bar than the plain read permission needed for the basic get operation). Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. Supports long-running operations, so a `202 Accepted` response with `Location`, `x-ms-operation-id`, and `Retry-After` headers may need to be polled. The definition response never includes the flow's sensitivity label. A `429` response includes a `Retry-After` header. Common error: `OperationNotSupportedForItem`.
