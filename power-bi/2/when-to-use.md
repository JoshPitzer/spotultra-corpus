---
plane: PowerBI
spotultra_id: "2"
operation_id: Groups_CapacityAssignmentStatusMyWorkspace
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

## Use this when

- A capacity assignment was just requested for the caller's own My workspace and the caller needs to confirm whether it has completed yet.
- A script needs to poll the caller's own My workspace assignment status until it reaches `CompletedSuccessfully` or `AssignmentFailed` before continuing.
- The caller's My workspace capacity move appears stuck, and they need to see whether it's still `InProgress` or has actually failed.
- A failed My workspace capacity assignment needs its `activityId` retrieved so the failure can be investigated further.
- The caller wants to confirm which capacity their own My workspace currently ended up on after a recent assignment request.
