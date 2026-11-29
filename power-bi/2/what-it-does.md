---
plane: PowerBI
spotultra_id: "2"
operation_id: Groups_CapacityAssignmentStatusMyWorkspace
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

## Operation

GET `/v1.0/myorg/CapacityAssignmentStatus` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the status of a capacity-assignment operation that was previously requested for the calling identity's own "My workspace." The path takes no workspace identifier at all — it always reads the status for the caller's personal workspace, never for any other workspace. Because assigning My workspace to a capacity can be an asynchronous, in-progress operation, this call gives a way to poll and confirm whether that assignment has finished, is still running, or has failed. It reads only — it does not itself assign, unassign, or otherwise change My workspace's capacity.

## What it returns or changes

The call changes nothing; it returns a `WorkspaceCapacityAssignmentStatus` object describing the state of the most recent assignment operation for the caller's My workspace. The `status` field is one of four values: `Pending` (received but not yet started), `InProgress` (running), `CompletedSuccessfully` (finished), or `AssignmentFailed` (failed). The response also includes `startTime`, and — once the operation has finished — `endTime` and `capacityId`; if the operation failed, an `activityId` is provided to help identify the failure.

## Who can call it and at what scope

This operation is strictly caller-scoped: it always reads the status for the calling identity's own "My workspace" and cannot report on any other workspace. The required delegated scopes are `Workspace.Read.All` and `Workspace.ReadWrite.All`. The documentation states no separate administrator-rights permission requirement for this My-workspace variant, unlike its explicit-workspace sibling.

## Limitations

None stated beyond the required scopes above.
