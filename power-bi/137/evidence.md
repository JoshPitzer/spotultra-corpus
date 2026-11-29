---
plane: PowerBI
spotultra_id: "137"
operation_id: Groups_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToCapacity
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 137 — Groups_AssignToCapacity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "137"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Permissions: the user must have administrator rights or assign permissions on the capacity; this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/AssignToCapacity"]["post"].description`)
Required Scope: Capacity.ReadWrite.All and Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/AssignToCapacity"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/groups-assign-to-capacity

Assigns the specified workspace to the specified capacity. To unassign My workspace from a capacity, provide an empty GUID (`00000000-0000-0000-0000-000000000000`) as the `capacityId`.
URI: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/AssignToCapacity`.
URI parameter: `groupId` (path, required, uuid) — the workspace ID.
Request body: `capacityId` (required, uuid) — the capacity ID; to unassign from a capacity, use an empty GUID.
Response: 200 OK, no described response body.
Sample request: `POST /v1.0/myorg/groups/{groupId}/AssignToCapacity` with a body holding only the required uuid string `capacityId`; sample response status 200.

## Notes

The documentation's own text notes this endpoint can also be used to unassign My workspace by passing an empty GUID, but that only applies to the sibling My-workspace-scoped endpoint (`/v1.0/myorg/AssignToCapacity`) — this operation's `groupId` path targets an explicit workspace, and the spec for this path parameter still describes only assignment behavior, not an unassign path for an explicit workspace. This is a state-changing write: it moves a named workspace's capacity.
