---
plane: Fabric
spotultra_id: "358"
operation_id: OneLakeDataAccessSecurity_GetDataAccessRole
capability: user-access/item-data-access-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

## Use this when

- Someone already knows the name of a specific OneLake data access role on an item and wants to see exactly what it grants — its decision rules, constraints, and members.
- A data owner wants to check one role's current definition before deciding how to change it.
- Someone needs to confirm which Microsoft Entra users or groups are members of a specific, already-named role.
- A person wants a role's current `ETag` so a follow-up update can be conditioned on it not having changed since it was last read.
- An administrator is troubleshooting an access issue and wants to inspect exactly what a single named role permits for a specific item.
- Someone needs to verify that row-level or column-level constraints on one named role are configured as expected.
