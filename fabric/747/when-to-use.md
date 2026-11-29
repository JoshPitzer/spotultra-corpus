---
plane: Fabric
spotultra_id: "747"
operation_id: Connections_ListConnectionRoleAssignments
capability: connections/admin-connections/list-role-assignments
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 747 — Connections_ListConnectionRoleAssignments

## Use this when

- I'm a Fabric administrator and need to see who owns or can use a connection I have no role on.
- I want to check whether a connection still has an owner after someone left the organization.
- I need the role assignment ID before changing or removing a principal's access as an admin.
- I'm auditing access to sensitive connections across the tenant.
