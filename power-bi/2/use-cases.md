---
plane: PowerBI
spotultra_id: "2"
operation_id: Groups_CapacityAssignmentStatusMyWorkspace
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

## 1. Confirming My workspace's capacity assignment completed

An analyst just requested that their My workspace be assigned to a capacity and wants to know when the move is finished before publishing new reports there. They call this operation and check for `status: CompletedSuccessfully`.

## 2. Diagnosing why My workspace still isn't on the expected capacity

A person expected their My workspace to be running on a specific capacity by now but it doesn't seem to be. They call this operation to see whether the assignment is still `InProgress` or came back as `AssignmentFailed`, and note the `activityId` if it failed.

## 3. Verifying which capacity My workspace is currently assigned to

Someone wants to double-check the current capacity of their own personal workspace after an earlier assignment or unassignment request. Calling this operation returns the resolved `capacityId` from the most recent operation on their My workspace.
