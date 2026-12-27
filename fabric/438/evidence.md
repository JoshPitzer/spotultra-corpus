---
plane: Fabric
spotultra_id: "438"
operation_id: Items_UpdateMapDefinition
capability: maps/map/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 438 — Items_UpdateMapDefinition

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "438"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `mapId` path parameters, an optional `updateMetadata` boolean query parameter, and a required `"in": "body"` parameter referencing `map.UpdateMapDefinitionRequest`, whose only (required) property is `definition` (`map.MapPublicDefinition`). The spec marks the operation `"x-ms-fabric-sdk-long-running-operation": true`.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Updating the Map's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition"]["post"].description`)
`updateMetadata`: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file" (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/update-map-definition

Overrides the definition for the specified Map. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition`, with an optional `updateMetadata` query parameter.
Request body (`UpdateMapDefinitionRequest`): `definition` (required, `MapPublicDefinition` — `format` and a `parts` array of `path`/`payload`/`payloadType`).
The documented request replaces the whole definition through the required `definition.parts` array (each part a `path`, `payload` and `payloadType`), sending a `map.json` part and a `.platform` part, with the optional boolean `updateMetadata` query parameter set so the `.platform` metadata is applied.
Response `200 OK` means the request completed successfully with no body; `202 Accepted` indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — Operation not supported for requested item; `CorruptedPayload` — The provided payload is corrupted.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/map-definition

JSON is the required format for a Map item's definition.
Only `map.json` is required; it carries schema, basemap, dataSources, iconSources, layerSources and layerSettings. Two other parts may be added: `queries`, a directory with one `.kql` file per layer source, each named `layerSource-<layerSourceId>.kql`, and `.platform`, which holds environment metadata.
For `updateMetadata`, this Map operation behaves like every item type's definition update: a `.platform` part in the body takes effect only when the query string carries `updateMetadata=true`, a parameter added recently.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
