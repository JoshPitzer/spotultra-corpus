---
plane: Fabric
spotultra_id: "433"
operation_id: Items_CreateMap
capability: maps/map/create
method: POST
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 433 — Items_CreateMap

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "433"` on the Fabric plane. The spec's body parameter references `map.CreateMapRequest`, whose only required property is `displayName`; `definition`, `description`, `folderId`, and `sensitivityLabelSettings` are all optional. This confirms a Map can be created as an empty shell (name only) or with a full public definition supplied upfront. The spec marks the operation `"x-ms-fabric-sdk-long-running-operation": true`.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/maps"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps"]["post"].description`)
Limitations: to create a Map, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/maps"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/create-map

Creates a Map in the specified workspace. This API supports long running operations (LRO).
To create a Map with a public definition, refer to the Map item definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps`.
Request body (`CreateMapRequest`): `displayName` (required) — must follow item-type naming rules; `definition` (optional, `MapPublicDefinition`); `description` (optional, max 256 characters); `folderId` (optional — if omitted, the Map is created with the workspace as its folder); `sensitivityLabelSettings` (optional).
Two documented examples: the first, a plain Map creation, supplies only `displayName` and `description` with no `definition`, and returns `201 Created` with the new Map's properties — confirming empty-shell creation without a definition is supported. The second, which creates a Map with a public definition, supplies a `definition.parts` array (a `map.json` part and a `.platform` part) alongside `displayName` and `description`.
Response `201 Created` returns the new `Map` object (`id`, `displayName`, `description`, `type: "Map"`, `workspaceId`, `sensitivityLabel`). `202 Accepted` indicates Map provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `InvalidItemType` — Item type is invalid; `ItemDisplayNameAlreadyInUse` — Item display name is already used; `CorruptedPayload` — The provided payload is corrupted; `WorkspaceItemsLimitExceeded` — Workspace item limit exceeded.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/map-definition

The definition format for Map items is JSON.
Only `map.json` counts as a required part; it holds core details for the map (schema, basemap, data sources, icon sources, layer sources, layer settings). Two parts are optional: `queries`, a directory of query files written in Kusto that back the layer sources, and `.platform`, which carries environment metadata.
`dataSources` in `map.json` can reference workspace items (Lakehouse, KQLDatabase, Ontology) or external connections; `layerSources` and `layerSettings` configure how bubbles, heatmaps, markers, lines, and polygons render on the map.

## Upstream change

The spec copy was brought to `map/swagger.json` paths["/workspaces/{workspaceId}/maps"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
