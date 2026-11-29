---
plane: PowerBI
spotultra_id: "38"
operation_id: Groups_GetUnusedArtifactsAsAdmin
capability: tenant-inventory-audit/admin-groups/unused-artifacts
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/unused
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

## Commonly confused with

### PowerBI 28 — Groups_GetGroupsAsAdmin

This operation lists all workspaces in the tenant rather than one workspace's unused items.

Choose PowerBI 28 when: the goal is to enumerate workspaces across the tenant.
Choose this operation when: a specific workspace is already known and the question is which items inside it have gone unused.

### PowerBI 29 — Groups_GetGroupAsAdmin

This operation reads the workspace's own properties, not a report of its unused items.

Choose PowerBI 29 when: the question is about the workspace itself — its name, capacity, storage format, state.
Choose this operation when: the question is about stale content (datasets, reports, dashboards) inside the workspace.

### PowerBI 30 — Groups_UpdateGroupAsAdmin

This operation modifies the workspace's properties rather than reporting its unused items.

Choose PowerBI 30 when: the goal is to change the workspace's name, description, storage format, or Log Analytics assignment.
Choose this operation when: the goal is to see which content inside the workspace has gone unused, with nothing changed.

### PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

This operation restores a deleted workspace rather than reporting unused items in an active one.

Choose PowerBI 37 when: the workspace has been deleted and needs to be brought back.
Choose this operation when: the workspace is active and the goal is a report of its unused content.
