---
plane: PowerBI
spotultra_id: "2"
operation_id: Groups_CapacityAssignmentStatusMyWorkspace
capability: workspaces-folders/capacity-assignment/status
method: GET
path: /v1.0/myorg/CapacityAssignmentStatus
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

## Commonly confused with

### PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

Same plane, same My-workspace scope; this sibling performs the assignment while this operation only checks its status.

Choose PowerBI 1 when: the need is to actually request that the caller's own My workspace be assigned to a capacity.
Choose this operation when: the need is to check the status of a My-workspace assignment already requested.

### PowerBI 139 — Groups_CapacityAssignmentStatus

Same mechanical capability string, same plane, but the explicit-workspace scope (`groupId`) rather than My-workspace.

Choose PowerBI 139 when: the need is to check the status of an explicitly identified workspace's assignment, by `groupId`.
Choose this operation when: the need is to check the status of the caller's own My-workspace assignment, with no workspace ID to supply.

### PowerBI 137 — Groups_AssignToCapacity

The assign action for the explicit-workspace scope — a different action and a different scope, same plane.

Choose PowerBI 137 when: the need is to assign an explicitly identified workspace to a capacity.
Choose this operation when: the need is to check the status of the caller's own My-workspace assignment.

### Fabric 153 — Workspaces_AssignToCapacity

Fabric's explicit-workspace assign action, other plane. No Fabric status-check or My-workspace endpoint exists in this corpus.

Choose Fabric 153 when: the need is to assign an explicitly identified workspace to a capacity on the Fabric plane.
Choose this operation when: the need is to check the status of the caller's own My-workspace assignment — this Power BI operation is the only path for that scope, since Fabric has neither a status-check nor a My-workspace endpoint.

### Fabric 635 — Workspaces_UnassignFromCapacity

Fabric's unassign action, other plane, a different action and a different scope (explicit workspace, not My workspace).

Choose Fabric 635 when: the need is to remove a specific, explicitly identified workspace's capacity assignment on the Fabric plane.
Choose this operation when: the need is to check the status of the caller's own My-workspace assignment.
