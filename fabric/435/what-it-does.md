---
plane: Fabric
spotultra_id: "435"
operation_id: Items_GetMap
capability: maps/map/get
method: GET
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 435 — Items_GetMap

## Operation

GET `/v1/workspaces/{workspaceId}/maps/{mapId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retrieves the basic item-level properties of one specific Map, identified by `mapId`, within a workspace. A Fabric Map is a geospatial visualization item that renders map layers from configured data sources; this operation returns the Map's identity and metadata — not its geospatial layer content, which is a separate, more detailed resource retrieved through the definition operation.

This is a direct lookup by ID: it targets exactly one Map and returns its current properties as they stand at the moment of the call. It performs no pagination and takes no query parameters beyond the path identifiers.

## What it returns or changes

Returns a `Map` object with the item's `id`, `displayName`, `description`, `type` (`"Map"`), `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. This is a pure read — it changes no tenant state and does not include the Map's public definition (base map, data sources, layer sources, or layer settings).

## Who can call it and at what scope

The result is scoped to the single Map identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read* permissions for that specific Map. Required delegated scope: `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

None stated beyond standard error handling: a `429` response includes a `Retry-After` header, and the common error `ItemNotFound` is returned if the requested Map does not exist.
