---
plane: PowerBI
spotultra_id: "29"
operation_id: Groups_GetGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/get
method: GET
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 29 — Groups_GetGroupAsAdmin

## Commonly confused with

### PowerBI 28 — Groups_GetGroupsAsAdmin

This operation lists all workspaces in the tenant rather than retrieving one by ID.

Choose PowerBI 28 when: the need is to enumerate, filter, or page through workspaces across the whole tenant.
Choose this operation when: a specific workspace's ID is already known and only that workspace's properties are needed.

### PowerBI 30 — Groups_UpdateGroupAsAdmin

This operation changes this workspace's properties rather than just reading them.

Choose PowerBI 30 when: the goal is to modify the workspace's name, description, storage format, or Log Analytics assignment.
Choose this operation when: the goal is only to read the workspace's current properties, with nothing changed.

### PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

This operation restores this workspace after deletion rather than reading its current properties.

Choose PowerBI 37 when: the workspace has already been deleted and needs to be brought back.
Choose this operation when: the workspace is active (or its current state needs confirming) and only its properties need to be read.

### PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

This operation lists unused items within this workspace rather than the workspace's own properties.

Choose PowerBI 38 when: the question is which datasets, reports, and dashboards inside this workspace haven't been used recently.
Choose this operation when: the question is about the workspace itself — its name, capacity, storage format, state — not the items inside it.
