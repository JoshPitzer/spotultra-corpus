---
plane: PowerBI
spotultra_id: "1"
operation_id: Groups_AssignMyWorkspaceToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/AssignToCapacity
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

## Commonly confused with

### PowerBI 137 — Groups_AssignToCapacity

Same plane, same mechanical capability string and same action, but 137 requires an explicit `groupId` and can target any workspace the caller administers, while this operation always targets the caller's own "My workspace" with no identifier needed.

Choose PowerBI 137 when: the target is any workspace the caller administers, identified explicitly by `groupId`.
Choose this operation when: the target is the caller's own "My workspace" and no workspace ID is being supplied.

### PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

Same plane, same My-workspace scope, but a read-only status check rather than the assign action.

Choose PowerBI 2 when: the need is to check the status of a My-workspace capacity assignment already requested.
Choose this operation when: the need is to request the assignment for My workspace itself.

### PowerBI 139 — Groups_CapacityAssignmentStatus

A status check for the explicit-workspace scope, other scope, same plane.

Choose PowerBI 139 when: the need is to check the status of an explicit-workspace capacity assignment, by `groupId`.
Choose this operation when: the need is to assign the caller's own My workspace to a capacity.

### Fabric 153 — Workspaces_AssignToCapacity

Fabric's explicit-workspace assign action, other plane. Fabric has no "My workspace" concept or endpoint in this corpus, so this operation has no direct Fabric-plane twin.

Choose Fabric 153 when: the need is to assign an explicitly identified workspace to a capacity on the Fabric plane.
Choose this operation when: the need is to assign the caller's own personal My workspace — this Power BI operation is the only path for that scope, since Fabric has no My-workspace endpoint.

### Fabric 635 — Workspaces_UnassignFromCapacity

Fabric's unassign action, other plane, a different scope (explicit workspace, not My workspace).

Choose Fabric 635 when: the need is to remove a specific, explicitly identified workspace's capacity assignment on the Fabric plane.
Choose this operation when: the need is to assign (or, using the empty-GUID convention, unassign) the caller's own My workspace.
