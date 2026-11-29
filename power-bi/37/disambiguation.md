---
plane: PowerBI
spotultra_id: "37"
operation_id: Groups_RestoreDeletedGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/restore
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/restore
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

## Commonly confused with

### PowerBI 28 — Groups_GetGroupsAsAdmin

This operation lists all workspaces rather than restoring one that was deleted.

Choose PowerBI 28 when: the goal is to find which workspaces exist or are deleted, including by filtering on workspace state.
Choose this operation when: a specific deleted workspace has already been identified and needs to be brought back.

### PowerBI 29 — Groups_GetGroupAsAdmin

This operation reads an active workspace's properties rather than restoring a deleted one.

Choose PowerBI 29 when: the workspace is active and only its current properties need to be read.
Choose this operation when: the workspace has been deleted and needs to be restored to existence.

### PowerBI 30 — Groups_UpdateGroupAsAdmin

This operation modifies an active workspace's properties rather than restoring a deleted one.

Choose PowerBI 30 when: the workspace already exists and only its properties (name, description, storage format, Log Analytics assignment) need to change.
Choose this operation when: the workspace no longer exists because it was deleted, and needs to be brought back first.

### PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

This operation lists unused items within an active workspace rather than restoring a deleted one.

Choose PowerBI 38 when: the workspace is active and the question is which items inside it have gone unused.
Choose this operation when: the workspace has been deleted and the goal is to bring it back into existence.

### Fabric 574 — Workspaces_RestoreWorkspace

Restores the same deleted workspace through the Fabric plane, and takes only the new administrator's Microsoft Entra object ID where this operation takes the new owner's sign-in name (email address).

Choose Fabric 574 when: the new administrator is a group, a service principal or the entire tenant, or is known by its object ID.
Choose this operation when: the person names the new owner, a user, by email address or sign-in name.
