---
plane: PowerBI
spotultra_id: "137"
operation_id: Groups_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToCapacity
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 137 — Groups_AssignToCapacity

## Commonly confused with

### Fabric 153 — Workspaces_AssignToCapacity

The Fabric plane twin for the same explicit-workspace task. Per the plane-precedence rule, the Fabric operation is the default choice for this task since it is generally available, not preview or beta.

Choose Fabric 153 when: no Power-BI-specific reason applies — this is the default path for assigning an explicit workspace to capacity.
Choose this operation when: the caller specifically needs the Power BI REST surface, for example existing Power-BI-only tooling, OData filtering elsewhere in a workflow, or (in other cases) a Fabric preview restriction — neither of which applies to this pair, since the Fabric endpoint is generally available.

### PowerBI 1 — Groups_AssignMyWorkspaceToCapacity

Same plane, same mechanical capability string and same action, but a different scope: it always targets the caller's own "My workspace" and takes no workspace identifier, while this operation requires an explicit `groupId`.

Choose PowerBI 1 when: the target is the caller's own "My workspace" and no workspace ID is being supplied.
Choose this operation when: the target is any workspace the caller administers, identified explicitly by `groupId`.

### Fabric 635 — Workspaces_UnassignFromCapacity

The opposite action, on the other plane: it removes a workspace's capacity assignment rather than creating one.

Choose Fabric 635 when: the need is to remove a specific workspace's capacity assignment.
Choose this operation when: the need is to assign a specific workspace to a capacity (or, using the empty-GUID convention on this same endpoint, unassign it, while staying on the Power BI REST surface).

### PowerBI 139 — Groups_CapacityAssignmentStatus

Same plane, same explicit-workspace scope, but a read-only status check rather than the assign action itself.

Choose PowerBI 139 when: the need is to check whether a previously requested explicit-workspace capacity assignment has completed.
Choose this operation when: the need is to request the assignment itself.

### PowerBI 2 — Groups_CapacityAssignmentStatusMyWorkspace

A read-only status check for the My-workspace variant, other scope, not an assign action.

Choose PowerBI 2 when: the need is to check the status of a "My workspace" capacity assignment.
Choose this operation when: the need is to assign an explicitly identified workspace to a capacity.
