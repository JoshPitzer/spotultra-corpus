---
plane: PowerBI
spotultra_id: "139"
operation_id: Groups_CapacityAssignmentStatus
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 139 — Groups_CapacityAssignmentStatus

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "139"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Gets the status of the assignment-to-capacity operation for the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus"]["get"].summary`)
Permissions: the user must have administrator rights or assign permissions on the capacity; this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus"]["get"].description`)
Required Scope: Workspace.Read.All and Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/groups-capacity-assignment-status

URI: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus`.
URI parameter: `groupId` (path, required, uuid) — the workspace ID.
Response: 200 OK with a `WorkspaceCapacityAssignmentStatus` body.
`WorkspaceCapacityAssignmentStatus` fields: `status` (AssignmentStatus enum: Pending, InProgress, CompletedSuccessfully, AssignmentFailed), `startTime`, `endTime`, `capacityId`, `activityId` (provided in case of an assignment failure).
Sample response for a completed assignment: an object carrying the always-present `status` string plus `activityId` (uuid), `startTime` and `endTime` (date-time) and `capacityId` (uuid).
Sample response for an assignment still in progress: an object carrying `status`, `startTime` and `capacityId` but no `endTime` yet.

## Notes

This is a GET that only reads and returns status.
