---
plane: Fabric
spotultra_id: "358"
operation_id: OneLakeDataAccessSecurity_GetDataAccessRole
capability: user-access/item-data-access-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

## Commonly confused with

### Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

Lists every data access role defined on this item, rather than retrieving one role's details by name.

Choose Fabric 354 when: the role names are not already known, or every role on the item needs to be seen.
Choose this operation when: the exact role name is already known and only that one role's details are needed.

### Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

Creates or updates a single role by name, rather than just reading its current details.

Choose Fabric 355 when: the need is to add a new role or change an existing role's definition.
Choose this operation when: the need is only to view a role's current definition, not change it.

### Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

Replaces the entire set of roles on this item, rather than reading one role by name.

Choose Fabric 356 when: the need is to replace the item's whole set of roles at once.
Choose this operation when: the need is to inspect one specific, already-named role.

### Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

Removes the named role, rather than reading its details.

Choose Fabric 357 when: the need is to remove the role entirely.
Choose this operation when: the need is only to view the role's current definition, not remove it.
