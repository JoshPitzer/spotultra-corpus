---
plane: Fabric
spotultra_id: "357"
operation_id: OneLakeDataAccessSecurity_DeleteDataAccessRole
capability: user-access/item-data-access-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

## Use this when

- A data owner needs to permanently remove a specific, already-named OneLake data access role from an item because it's no longer needed.
- Someone is decommissioning a team's access and wants to remove the exact role that granted that team access, without touching any other role on the item.
- A security cleanup effort has identified a stale or duplicate role by name that should be removed.
- An administrator made a mistake creating a role with the wrong name and wants to delete it before recreating it correctly.
- Someone is revoking access previously granted through a specific role, and removing the role itself is the intended way to revoke it.
- A team is retiring an old row-level or column-level security policy by removing the single named role that implemented it.
