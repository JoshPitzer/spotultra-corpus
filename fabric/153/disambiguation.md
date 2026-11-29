---
plane: Fabric
spotultra_id: "153"
operation_id: Workspaces_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToCapacity
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 153 — Workspaces_AssignToCapacity

## Commonly confused with

### Fabric 635 — Workspaces_UnassignFromCapacity

This is the exact opposite action on the same plane: it removes a workspace's capacity assignment rather than creating one, using the same explicit `workspaceId` path parameter and the same admin-role and scope requirements.

Choose Fabric 635 when: the need is to take a specific workspace off its current capacity.
Choose this operation when: the need is to put a specific workspace onto a capacity.

### PowerBI 137 — Groups_AssignToCapacity

The Power BI plane's twin for this exact task: assigning an explicitly identified workspace (by `groupId`) to a capacity. Per the plane-precedence rule, the Fabric operation is the default choice for this task since it is generally available, not preview or beta, unless the caller specifically needs the Power BI REST surface.

Choose PowerBI 137 when: the caller specifically needs the Power BI REST API surface for this assignment (for example, existing Power BI-only tooling or workflow integration).
Choose this operation when: no Power-BI-specific reason applies, since this Fabric endpoint is the default path for assigning an explicit workspace to capacity.

### PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

Same mechanical capability string as this operation, but a different scope in effect: it takes no workspace identifier at all and always targets the calling identity's own personal "My workspace," never an arbitrary workspace.

Choose PowerBI 1 when: the target is the caller's own "My workspace" and no workspace ID is being supplied.
Choose this operation when: the target is any workspace the caller administers, identified explicitly by its workspace ID.

### PowerBI 139 — Groups_CapacityAssignmentStatus

A read-only status check for an explicit-workspace assignment already requested, not an action that assigns anything.

Choose PowerBI 139 when: the need is to check whether a previously requested explicit-workspace capacity assignment has completed.
Choose this operation when: the need is to request the assignment itself.

### PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

A read-only status check for the "My workspace" assignment, not an assignment action, and scoped to the caller's own workspace rather than an explicit one.

Choose PowerBI 2 when: the need is to check the status of a "My workspace" capacity assignment.
Choose this operation when: the need is to request an assignment for an explicitly identified workspace.
