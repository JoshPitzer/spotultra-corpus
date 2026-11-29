---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## Use this when

- Someone wants to add one new OneLake data access role to a Fabric item without touching any of the item's other existing roles.
- A data owner wants to change the permission rules or membership of one specific, already-named role on an item.
- Someone needs to grant a new group or user read access to specific paths, tables, or columns in an item by defining a single named role for them.
- A team wants to safely upsert a role definition and control what happens on a naming conflict, by choosing to overwrite the existing role or abort the call.
- Someone wants to update a single role's definition conditionally, based on its current ETag, so the change only applies if nothing else has modified it since it was last read.
- A person needs to apply row-level or column-level constraints to one specific role on an item's tables.
