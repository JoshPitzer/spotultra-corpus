---
plane: Fabric
spotultra_id: "747"
operation_id: Connections_ListConnectionRoleAssignments
capability: connections/admin-connections/list-role-assignments
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 747 — Connections_ListConnectionRoleAssignments

## Commonly confused with

### Fabric 21 — Connections_ListConnectionRoleAssignments

The non-admin list requires a role on the connection or admin on its gateway; the admin list works for any connection with Tenant scopes.

Choose Fabric 21 when: you have your own role on the connection and are not acting as tenant administrator.

### Fabric 748 — Connections_GetConnectionRoleAssignment

The admin get returns a single known role assignment rather than all assignments on the connection.

Choose Fabric 748 when: you already have the role assignment ID.

### Fabric 746 — Connections_GetConnection

This returns the connection's own configuration, not who has access to it.

Choose Fabric 746 when: you need connection details such as type, gateway or privacy level.
