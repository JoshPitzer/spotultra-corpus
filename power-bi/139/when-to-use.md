---
plane: PowerBI
spotultra_id: "139"
operation_id: Groups_CapacityAssignmentStatus
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 139 — Groups_CapacityAssignmentStatus

## Use this when

- A capacity assignment was just requested for a specific workspace and someone needs to confirm whether it has completed yet.
- An automation script needs to poll a specific workspace's assignment status until it reaches `CompletedSuccessfully` or `AssignmentFailed` before continuing.
- A workspace's capacity move appears stuck, and an administrator needs to see whether it's still `InProgress` or has actually failed.
- A failed capacity assignment needs its `activityId` retrieved so the failure can be investigated further.
- An administrator wants to confirm which capacity a specific workspace currently ended up on after a recent assignment request.
