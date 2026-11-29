---
plane: PowerBI
spotultra_id: "28"
operation_id: Groups_GetGroupsAsAdmin
capability: tenant-inventory-audit/admin-groups/list
method: GET
path: /v1.0/myorg/admin/groups
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 28 — Groups_GetGroupsAsAdmin

## Commonly confused with

### PowerBI 29 — Groups_GetGroupAsAdmin

This operation retrieves one specific workspace by its ID rather than listing all workspaces in the tenant.

Choose PowerBI 29 when: the workspace ID is already known and only that single workspace's properties are needed.
Choose this operation when: the need is a list of workspaces across the tenant, optionally filtered, expanded, or paged.

### PowerBI 30 — Groups_UpdateGroupAsAdmin

This operation changes one workspace's properties rather than listing workspaces.

Choose PowerBI 30 when: the goal is to modify a specific workspace's name, description, storage format, or Log Analytics assignment.
Choose this operation when: the goal is to read workspace data across the tenant, not to change anything.

### PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

This operation restores one deleted workspace rather than listing workspaces.

Choose PowerBI 37 when: a specific deleted workspace (already identified, for example via this operation's `state eq 'Deleted'` filter) needs to be brought back.
Choose this operation when: the goal is to discover which workspaces exist or which are deleted, not to act on any of them.

### PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

This operation lists unused items within one specific workspace rather than listing all workspaces.

Choose PowerBI 38 when: the workspace is already known and the question is which datasets, reports, and dashboards within it have gone unused.
Choose this operation when: the question is which workspaces exist in the tenant, not which items inside a given workspace are unused.
