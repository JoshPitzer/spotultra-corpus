---
plane: Fabric
spotultra_id: "434"
operation_id: Items_DeleteMap
capability: maps/map/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 434 — Items_DeleteMap

## Spec source

`tools/sources/authoring/maps/actions/map.json` — the operation located by `"x-spotultra-spotultra-id": "434"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `mapId` path parameters and an optional `hardDelete` boolean query parameter; there is no `"in": "body"` parameter. There is no `x-ms-fabric-sdk-long-running-operation` marker on this operation.

## Documentation sources

### `tools/sources/authoring/maps/actions/map.json` (spec record)

Deletes the specified Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the Map. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/maps/{mapId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/map/items/delete-map

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/maps/{mapId}`, with an optional `hardDelete` query parameter.
`hardDelete`: when `true`, the item is permanently deleted and cannot be recovered; when `false` or not specified, the item is soft-deleted if the item type supports it.
Two documented examples: a plain `DELETE` on `/v1/workspaces/{workspaceId}/maps/{mapId}` without the optional boolean `hardDelete` query parameter, and a hard delete that sets `hardDelete` to true; both return `200 OK` with no body.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — The requested item was not found; `InsufficientWorkspaceRole` — User doesn't have sufficient workspace role; `FeatureNotAvailable` — soft deletion feature not available; `UnsupportedItemType` — soft deletion not supported by the requested item type; `TenantSwitchDisabled` — soft deletion disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
