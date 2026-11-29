---
plane: Fabric
spotultra_id: "435"
operation_id: Items_GetMap
capability: maps/map/get
method: GET
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 435 — Items_GetMap

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "435"` on the Fabric plane. The spec's `parameters` array lists only the `workspaceId` and `mapId` path parameters; there is no `"in": "body"` parameter and no optional query parameter.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Returns properties of the specified Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/get-map

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps/{mapId}`.
Response `200 OK` returns a `Map` object with `id`, `displayName`, `description`, `type` (`"Map"`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
The documented `200 OK` response is a `Map` object carrying `id` and `workspaceId` (uuid strings), `displayName` and `description` (strings), `type` (`Map` for this item, the one member always present), and `sensitivityLabel.id` (uuid string).
429 response returns a `Retry-After` header.
Common error code: `ItemNotFound` — The requested item was not found.

## Upstream change

The spec copy was brought to `map/swagger.json` paths["/workspaces/{workspaceId}/maps/{mapId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
