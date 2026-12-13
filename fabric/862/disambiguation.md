---
plane: Fabric
spotultra_id: "862"
operation_id: OneLakeDataAccessSecurity_GetPrincipalAccessRecords
capability: user-access/item-data-access-roles/get-principal-access-records
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/principalDataAccessRecords
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 862 — OneLakeDataAccessSecurity_GetPrincipalAccessRecords

## Commonly confused with

### Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

fabric/354 lists the data access role definitions on an item (rules and members); this operation computes what one principal ends up with across all of them.

Choose Fabric 354 when: you want the roles themselves, not one principal's combined result.

### Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

fabric/358 returns one named data access role; this operation evaluates a principal across every applicable role.

Choose Fabric 358 when: you know the role and want its rules and members.

### Fabric 384 — Items_ListItemAccessDetails

fabric/384 is an admin listing of which principals hold item permissions (such as Read or Write) on an item; this operation reports OneLake path-level data access for one principal.

Choose Fabric 384 when: you want item permissions for everyone with access, as a tenant admin.

### Fabric 100 — Users_ListAccessEntities

fabric/100 is an admin listing of the items a user can access across the tenant; this operation looks inside one item at one principal's OneLake data access.

Choose Fabric 100 when: you want a user's access across all items.
