---
plane: PowerBI
spotultra_id: "139"
operation_id: Groups_CapacityAssignmentStatus
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 139 — Groups_CapacityAssignmentStatus

## 1. Polling until an assignment finishes

An automation script just requested that a workspace be assigned to a capacity and needs to know when the move is done before proceeding to the next step. It repeatedly calls this operation with the workspace's `groupId` until `status` reports `CompletedSuccessfully`.

## 2. Diagnosing a stuck or failed assignment

A workspace's capacity assignment was requested some time ago and the workspace still doesn't appear to be running on the target capacity. An administrator checks this operation to see whether the status is `InProgress`, or `AssignmentFailed` with an `activityId` to investigate.

## 3. Confirming which capacity a workspace landed on

After a batch of workspace-to-capacity assignments, an administrator wants to verify each workspace actually ended up on the intended capacity. Calling this operation for a given workspace returns the resolved `capacityId` from its most recent assignment.
