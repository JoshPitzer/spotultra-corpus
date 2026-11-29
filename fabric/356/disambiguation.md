---
plane: Fabric
spotultra_id: "356"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles
capability: user-access/item-data-access-roles/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

## Commonly confused with

### Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

Lists all existing data access roles already defined on this item, rather than replacing them.

Choose Fabric 354 when: the need is only to see the roles that currently exist on the item.
Choose this operation when: the need is to replace the item's whole set of roles with a new complete definition.

### Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

Upserts just ONE named role, leaving every other existing role on the item untouched, rather than replacing the entire set of roles in one bulk call.

Choose Fabric 355 when: the need is to add or change a single role by name without affecting any other roles on the item.
Choose this operation when: the need is to replace the item's entire set of roles at once — including removing roles left out of the submitted set.

### Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

Reads one existing role's current details by name, rather than replacing the whole set.

Choose Fabric 358 when: the need is only to view one role's current definition.
Choose this operation when: the need is to replace the item's entire role set.

### Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

Removes one specific named role, rather than replacing the entire set.

Choose Fabric 357 when: the need is to remove just one role by name, leaving the rest of the item's roles unchanged.
Choose this operation when: the need is to replace the entire role set at once, which can also remove roles simply by leaving them out of the payload.
