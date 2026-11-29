---
plane: Fabric
spotultra_id: "287"
operation_id: Items_DeleteEventstream
capability: eventstream/eventstream/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 287 — Items_DeleteEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "287"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Deletes the specified eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["delete"].summary`)
"## Permissions — The caller must have *write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["delete"].description`)
"## Required Delegated Scopes — Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/delete-eventstream

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
`hardDelete` chooses the deletion mode: `true` removes the item permanently with no way to recover it, while `false` or leaving it out soft-deletes the item when its item type supports soft deletion.
`200 OK` is returned on success.
Common error codes on other status codes: `ItemNotFound` (no item matches the request); `InsufficientWorkspaceRole` (the user's workspace role is not high enough); `FeatureNotAvailable` (possibly because the soft deletion feature is unavailable); `UnsupportedItemType` (possibly because the requested item type does not support soft deletion); `TenantSwitchDisabled` (possibly because the tenant admin has turned soft deletion off); `InvalidTargetItemStateForSoftDeletion` (the item's state does not allow soft deletion); `InvalidParentItemStateForSoftDeletion` (the item's parent is not in the Active state).
