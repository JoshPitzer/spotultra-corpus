---
plane: PowerBI
spotultra_id: "2"
operation_id: Groups_CapacityAssignmentStatusMyWorkspace
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

## Spec source

`tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` — the operation located by `"x-spotultra-spotultra-id": "2"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/capacity-assignment.json` (spec record)

Gets the status of the **My workspace** assignment-to-capacity operation. (`paths["/v1.0/myorg/CapacityAssignmentStatus"]["get"].summary`)
Required Scope: Workspace.Read.All and Workspace.ReadWrite.All. (`paths["/v1.0/myorg/CapacityAssignmentStatus"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/groups-capacity-assignment-status-my-workspace

URI: `GET https://api.powerbi.com/v1.0/myorg/CapacityAssignmentStatus` — no path parameters; always reads the calling identity's own "My workspace" status.
Response: 200 OK with a `WorkspaceCapacityAssignmentStatus` body.
`WorkspaceCapacityAssignmentStatus` fields: `status` (AssignmentStatus enum: Pending, InProgress, CompletedSuccessfully, AssignmentFailed), `startTime`, `endTime`, `capacityId`, `activityId` (provided in case of an assignment failure).
Sample completed response: status 200 with a `WorkspaceCapacityAssignmentStatus` object whose `status` is `CompletedSuccessfully`, carrying `activityId` (uuid), `startTime` and `endTime` (date-time) and `capacityId` (uuid); an empty-GUID `capacityId` (`00000000-0000-0000-0000-000000000000`) indicates My workspace was unassigned from its capacity.
Sample in-progress response: status 200 with `status` `InProgress`, `startTime` (date-time) and `capacityId` (uuid), and no `endTime` yet.

## Notes

This is a GET that only reads and returns status. The documentation page states no explicit "Permissions" section (unlike the sibling explicit-workspace status endpoint, which lists administrator-rights and service-principal-profile permissions) — only a Required Scope is stated here, consistent with this being a self-scoped read of the caller's own My workspace.
