---
plane: PowerBI
spotultra_id: "139"
operation_id: Groups_CapacityAssignmentStatus
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/groups/{groupId}/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 139 — Groups_CapacityAssignmentStatus

## Commonly confused with

### PowerBI 137 — Groups_AssignToCapacity

Same plane, same explicit-workspace scope, but this sibling performs the assignment while this operation only checks the status of an assignment already requested.

Choose PowerBI 137 when: the need is to actually request that a specific workspace be assigned to a capacity.
Choose this operation when: the need is to check whether an explicit-workspace assignment already requested has completed.

### PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

Same mechanical capability string, same plane, but the My-workspace scope (no workspace identifier) rather than an explicit `groupId`.

Choose PowerBI 2 when: the need is to check the status of the caller's own "My workspace" capacity assignment.
Choose this operation when: the need is to check the status for an explicitly identified workspace, by `groupId`.

### PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

The assign action for the My-workspace scope — a different action and a different scope, same plane.

Choose PowerBI 1 when: the need is to assign the caller's own "My workspace" to a capacity.
Choose this operation when: the need is to check the status of an explicit-workspace assignment.

### Fabric 153 — Workspaces_AssignToCapacity

Fabric's explicit-workspace assign action, other plane. There is no Fabric status-check endpoint for capacity assignment in this corpus.

Choose Fabric 153 when: the need is to assign an explicitly identified workspace to a capacity on the Fabric plane.
Choose this operation when: the need is to check assignment status — this Power BI operation is the only status-check endpoint available in this corpus, since Fabric has none.

### Fabric 635 — Workspaces_UnassignFromCapacity

Fabric's unassign action, other plane, a different action from a status check.

Choose Fabric 635 when: the need is to remove a specific workspace's capacity assignment on the Fabric plane.
Choose this operation when: the need is to check the status of an explicit-workspace capacity assignment.
