---
plane: Fabric
spotultra_id: "357"
operation_id: OneLakeDataAccessSecurity_DeleteDataAccessRole
capability: user-access/item-data-access-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

## Commonly confused with

### Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

Lists all existing data access roles on this item, rather than removing one.

Choose Fabric 354 when: the need is only to see which roles exist, for example before deciding which one to remove.
Choose this operation when: the specific role to remove is already known by name.

### Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

Creates or updates a single role, rather than removing one.

Choose Fabric 355 when: the need is to add a new role or change an existing role's definition.
Choose this operation when: the need is to remove an existing role entirely.

### Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

Replaces the entire set of roles on this item in one bulk call, rather than removing a single named role.

Choose Fabric 356 when: the need is to replace the item's whole set of roles at once — which can also remove roles by leaving them out of the payload.
Choose this operation when: the need is to remove exactly one named role while leaving every other role on the item untouched.

### Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

Reads the role's current details by name, rather than removing it.

Choose Fabric 358 when: the need is only to view the role's current definition before deciding whether to act on it.
Choose this operation when: the decision has already been made to remove the role.
