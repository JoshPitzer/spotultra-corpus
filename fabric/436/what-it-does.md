---
plane: Fabric
spotultra_id: "436"
operation_id: Items_UpdateMap
capability: maps/map/update
method: PATCH
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 436 — Items_UpdateMap

## Operation

PATCH `/v1/workspaces/{workspaceId}/maps/{mapId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the basic metadata of one specific Map, identified by `mapId`, within a workspace. The request body accepts only two fields — `displayName` and `description` — so this operation is limited strictly to renaming a Map or changing its description; it does not touch the Map's geospatial content (base map, data sources, layer sources, or layer settings), which lives in a separate definition resource updated through a different operation.

Fields omitted from the request body are left unchanged; only the fields supplied are modified.

## What it returns or changes

Changes the identified Map's `displayName` and/or `description` in the workspace. On success, returns `200 OK` with the updated `Map` object reflecting the new values, including `id`, `displayName`, `description`, `type` (`"Map"`), and `workspaceId`. It does not alter the Map's `id`, `workspaceId`, `folderId`, `sensitivityLabel`, or its geospatial definition.

## Who can call it and at what scope

The effect is scoped to the single Map identified in the path, within the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific Map. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

The updatable fields are limited to `displayName` (must follow item-type naming rules) and `description` (maximum 256 characters); no other Map property, including its definition, can be changed through this operation. A `429` response includes a `Retry-After` header. Common errors: `ItemNotFound` and `InvalidRequest` — invalid update request.
