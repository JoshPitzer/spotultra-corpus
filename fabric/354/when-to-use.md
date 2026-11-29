---
plane: Fabric
spotultra_id: "354"
operation_id: OneLakeDataAccessSecurity_ListDataAccessRoles
capability: user-access/item-data-access-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

## Use this when

- Someone needs to see every OneLake data access role currently defined on a specific lakehouse, warehouse, or other Fabric item.
- A data owner wants to review which users, groups, or Fabric item members currently have read access to particular paths, tables, or columns within one item's data before making a change.
- Someone wants to confirm that a recent role change actually took effect by reading back the item's current set of roles.
- A governance or security reviewer is auditing an item's data-level security roles as part of a compliance check.
- Someone needs to page through a large number of roles defined on one item using a continuation token.
- A person wants each role's current `eTag` so a later create-or-update call can be conditioned on the existing state.
