---
plane: PowerBI
spotultra_id: "30"
operation_id: Groups_UpdateGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/update
method: PATCH
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 30 — Groups_UpdateGroupAsAdmin

## Commonly confused with

### PowerBI 28 — Groups_GetGroupsAsAdmin

This operation lists all workspaces rather than modifying one.

Choose PowerBI 28 when: the need is to enumerate or search workspaces across the tenant.
Choose this operation when: a specific workspace's properties (name, description, storage format, Log Analytics assignment) need to be changed.

### PowerBI 29 — Groups_GetGroupAsAdmin

This operation reads this workspace's current properties rather than changing them.

Choose PowerBI 29 when: the goal is only to see the workspace's current state, with nothing changed.
Choose this operation when: the goal is to actually modify the workspace's properties.

### PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

This operation restores a deleted workspace rather than modifying an active one's properties.

Choose PowerBI 37 when: the workspace has already been deleted and needs to be brought back into existence.
Choose this operation when: the workspace is active and its existing properties (not its existence) need to change.

### PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

This operation lists unused items within this workspace rather than modifying the workspace's own properties.

Choose PowerBI 38 when: the question is which datasets, reports, and dashboards inside the workspace haven't been used.
Choose this operation when: the goal is to change the workspace's own name, description, storage format, or Log Analytics assignment.
