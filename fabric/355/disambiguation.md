---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## Commonly confused with

### Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

Lists all existing data access roles already defined on this item, rather than creating or updating one.

Choose Fabric 354 when: the need is only to see the roles that already exist on the item.
Choose this operation when: the need is to add a new role or change one existing role by name.

### Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

Replaces the ENTIRE set of data access roles on this item in one bulk PUT call — any role not included in the payload is removed — rather than upserting just one named role.

Choose Fabric 356 when: the need is to replace the whole set of roles on the item at once, for example to remove roles that are no longer wanted along with adding or changing others.
Choose this operation when: the need is to add or change exactly one role while leaving every other role on the item untouched.

### Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

Reads one existing role's current details by name, rather than creating or updating it.

Choose Fabric 358 when: the need is only to view a role's current definition.
Choose this operation when: the need is to create a new role or change an existing role's definition.

### Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

Removes a role by name, rather than creating or updating one.

Choose Fabric 357 when: the need is to remove a role that is no longer wanted.
Choose this operation when: the need is to add a new role or update an existing one, not remove it.
