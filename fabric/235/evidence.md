---
plane: Fabric
spotultra_id: "235"
operation_id: Items_UpdateDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 235 — Items_UpdateDigitalTwinBuilderFlowDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "235"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `digitalTwinBuilderFlowId` path parameters, an optional `updateMetadata` query parameter, and a required `"in": "body"` parameter (`updateDigitalTwinBuilderFlowDefinitionRequest`) whose schema requires a `definition` object.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Overrides the definition for the specified Digital Twin Builder Flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].description`)
Updating the Digital Twin Builder Flow's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/update-digital-twin-builder-flow-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/updateDefinition`, with an optional `updateMetadata` query parameter.
`updateMetadata`: when `true` and a `.platform` file is included in the supplied definition, the item's metadata (such as display name) is updated using that file's contents.
Request body: `definition` (required) — a `DigitalTwinBuilderFlowPublicDefinition` object with `format` and a `parts` array of `path`/`payload`/`payloadType`.
Response `200 OK` indicates the request completed successfully with no body; `202 Accepted` indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem`, `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
