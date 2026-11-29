---
plane: Fabric
spotultra_id: "354"
operation_id: OneLakeDataAccessSecurity_ListDataAccessRoles
capability: user-access/item-data-access-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

## Commonly confused with

### Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

Creates or updates (upserts) exactly ONE named data access role on this item, rather than reading the full set of existing roles.

Choose Fabric 355 when: the need is to add a new role or change one existing role by name.
Choose this operation when: the need is to see all the data access roles that already exist on the item.

### Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

Replaces the ENTIRE set of data access roles on this item in one bulk PUT call, rather than reading the roles that currently exist.

Choose Fabric 356 when: the need is to overwrite the whole set of roles on the item with a new complete definition.
Choose this operation when: the need is only to view the roles currently defined, without changing anything.

### Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

Retrieves the details of one specific role by name, rather than the full list of roles on the item.

Choose Fabric 358 when: the exact role name is already known and only that one role's details are needed.
Choose this operation when: the full set of roles on the item needs to be seen, or the role names are not already known.

### Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

Removes one specific role by name, rather than reading any roles.

Choose Fabric 357 when: the need is to remove a role that is no longer wanted.
Choose this operation when: the need is to see which roles exist, not to remove any of them.
