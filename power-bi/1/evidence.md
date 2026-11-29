---
plane: PowerBI
spotultra_id: "1"
operation_id: Groups_AssignMyWorkspaceToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/AssignToCapacity
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "1"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Permissions: the user must have administrator rights or Assign permission on the capacity. (`paths["/v1.0/myorg/AssignToCapacity"]["post"].description`)
Required Scope: Capacity.ReadWrite.All and Workspace.ReadWrite.All. (`paths["/v1.0/myorg/AssignToCapacity"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/groups-assign-my-workspace-to-capacity

Assigns **My workspace** to the specified capacity. To unassign My workspace from a capacity, provide an empty GUID (`00000000-0000-0000-0000-000000000000`) as the `capacityId`.
URI: `POST https://api.powerbi.com/v1.0/myorg/AssignToCapacity` — no path parameters; the workspace targeted is always the calling identity's own "My workspace."
Request body: `capacityId` (required, uuid) — the capacity ID; to unassign from a capacity, use an empty GUID.
Response: 200 OK, no described response body.
Sample request: `POST /v1.0/myorg/AssignToCapacity` with a JSON object body holding the required `capacityId` (string, uuid) member; sample response status 200.

## Notes

This is a state-changing write: it moves the caller's My workspace to a named capacity. The documentation page carries no explicit "service principal profile" permission line unlike the sibling explicit-workspace endpoint (Groups_AssignToCapacity) — consistent with "My workspace" being a concept tied to a single calling identity rather than an arbitrary named workspace.
