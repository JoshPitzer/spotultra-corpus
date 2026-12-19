---
plane: Fabric
spotultra_id: "436"
operation_id: Items_UpdateMap
capability: maps/map/update
method: PATCH
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 436 — Items_UpdateMap

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "436"` on the Fabric plane. The spec's body parameter references `map.UpdateMapRequest`, whose only properties are `displayName` and `description` — no `definition` field is present on this request schema, confirming this operation covers only the Map's basic metadata, not its geospatial layer content (which is updated separately via `Items_UpdateMapDefinition`).

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Updates the properties of the specified Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/update-map

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps/{mapId}`.
Request body (`UpdateMapRequest`): `displayName` (optional string, must follow item-type naming rules) and `description` (optional string, maximum 256 characters) — these are the only two updatable fields.
Sample request updates both `displayName` and `description`; sample response (`200 OK`) returns the updated `Map` object reflecting the new values.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — The requested item was not found; `InvalidRequest` — Invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `map.UpdateMapRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `map/swagger.json` paths["/workspaces/{workspaceId}/maps/{mapId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
