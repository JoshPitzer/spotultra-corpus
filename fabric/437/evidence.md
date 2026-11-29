---
plane: Fabric
spotultra_id: "437"
operation_id: Items_GetMapDefinition
capability: maps/map/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 437 — Items_GetMapDefinition

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "437"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `mapId` path parameters and an optional `format` query parameter — there is no `"in": "body"` parameter, so this operation takes no request body. The spec marks the operation `"x-ms-fabric-sdk-long-running-operation": true` and uses HTTP `POST` even though it only reads the definition; this repository's convention for Fabric `getDefinition`-style action endpoints (confirmed against sibling operations such as `Items_GetDigitalTwinBuilderFlowDefinition` already authored elsewhere in this inventory) records `is_write: false` for this action-shaped, POST-verbed retrieval, since it returns the current definition without modifying anything.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

When you get a Map's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/get-map-definition

Returns the specified Map public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition`, with an optional `format` query parameter (the format of the Map public definition; additional format types may be added over time).
The documented request has no request body — only path parameters and the optional `format` query parameter.
Response `200 OK` returns a `MapDefinitionResponse` containing a `definition` (`MapPublicDefinition`, made of an optional `format` and a `parts` array; each part carries `path`, `payload`, and `payloadType`, currently only `InlineBase64`).
Sample response shows a `map.json` part and a `.platform` part, both `InlineBase64`-encoded.
`202 Accepted` indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — Operation not supported for requested item.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/map-definition

A Map item's definition has to be written in JSON.
Only `map.json` is a required part. Two further parts are optional: `queries`, a folder holding one Kusto query file for each layer source, each file named `layerSource-<layerSourceId>.kql`; and `.platform`, which carries environment metadata.
`map.json` contains `$schema`, `basemap` (view/style/controls/theme configuration), `dataSources` (references to Lakehouse, KQLDatabase, Ontology workspace items, or external Connections), `iconSources`, `layerSources` (per-layer source configuration, including Kusto, pmtiles, or geojson types), and `layerSettings` (per-layer rendering configuration — bubble, heatmap, marker, line, and polygon styling, filters, tooltips, and data labels).

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
