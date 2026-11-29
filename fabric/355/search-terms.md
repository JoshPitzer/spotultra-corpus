---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: search-terms
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## Search terms

1. Create a new OneLake data access role on this lakehouse
2. Grant a group read access to specific tables via a data access role
3. Update just this one data access role's permission rules
4. Add a row-level security role to this Fabric item without touching the others
5. Upsert a single data access role by name
6. Change the members of one existing data access role
7. Set a column-level constraint on a single role for this item
8. Add a new role but abort if one with that name already exists
9. Overwrite an existing data access role's decision rules
10. Grant a service principal access through a new OneLake role
