---
plane: Fabric
spotultra_id: "635"
operation_id: Workspaces_UnassignFromCapacity
capability: workspaces-folders/capacity-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromCapacity
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 635 — Workspaces_UnassignFromCapacity

## Commonly confused with

### Fabric 153 — Workspaces_AssignToCapacity

This is the exact opposite action on the same plane: it creates a workspace's capacity assignment rather than removing one, using the same explicit `workspaceId` path parameter and the same scope requirements.

Choose Fabric 153 when: the need is to put a specific workspace onto a capacity.
Choose this operation when: the need is to take a specific workspace off its current capacity.

### PowerBI 137 — Groups_AssignToCapacity

The Power BI plane's explicit-workspace assign action — the opposite action, on the other plane. There is no Power BI "unassign" endpoint in this corpus; removing an explicit workspace's capacity assignment is only possible through this Fabric operation.

Choose PowerBI 137 when: the need is to assign (not remove) an explicitly identified workspace to a capacity, and there is a specific reason to use the Power BI REST surface.
Choose this operation when: the need is to remove a capacity assignment from a specific workspace — this is the only way to do so in this corpus, since Power BI has no unassign endpoint for an explicit workspace.

### PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

Power BI's "My workspace" assign action — opposite action, other plane, and a different scope (always the caller's own personal workspace, no workspace ID needed).

Choose PowerBI 1 when: the need is to assign the caller's own "My workspace" to a capacity.
Choose this operation when: the need is to remove a capacity assignment from an explicitly identified workspace.

### PowerBI 139 — Groups_CapacityAssignmentStatus

A read-only status check for the explicit-workspace assignment, on the other plane, not an action that changes the assignment.

Choose PowerBI 139 when: the need is to check the status of a previously requested explicit-workspace capacity assignment.
Choose this operation when: the need is to remove that assignment altogether.

### PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

A read-only status check for the "My workspace" assignment, other plane, other scope, not an action that changes anything.

Choose PowerBI 2 when: the need is to check the status of a "My workspace" capacity assignment.
Choose this operation when: the need is to remove a capacity assignment from an explicitly identified workspace.
