---
plane: Fabric
spotultra_id: "242"
operation_id: Items_UpdateDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "242"` on the Fabric plane. The `parameters` array lists the `workspaceId` and `digitaltwinbuilderId` path parameters, one optional query parameter `updateMetadata`, and a required `"in": "body"` parameter, `updateDigitalTwinBuilderDefinitionRequest`, whose schema requires a `definition` object. The operation is flagged `x-ms-fabric-sdk-long-running-operation: true`. The summary states: "Updates the definition of a specified DigitalTwinBuilder. The update overrides the current definition."

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Updates the definition of a specified DigitalTwinBuilder. The update overrides the current definition. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].description`)
"Updating the digitaltwinbuilder definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].description`)
`updateMetadata` — "Whether to update the item's metadata if it is provided in the `.platform` file. True - Update the metadata if it is provided in the `.platform` file as part of the definition, False - Do not update the metadata." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/update-digital-twin-builder-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition`, with an optional `updateMetadata` query parameter.
Request body: `definition` (required) — a `DigitalTwinBuilderDefinition` object with `format` and a `parts` array of `path`/`payload`/`payloadType`.
Responses: `200 OK` with no body on synchronous completion; `202 Accepted` with `Location`, `x-ms-operation-id`, and `Retry-After` headers when the update is in progress.
Common error codes: `OperationNotSupportedForItem` — Operation not supported for requested item; `CorruptedPayload` — The provided payload is corrupted.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
