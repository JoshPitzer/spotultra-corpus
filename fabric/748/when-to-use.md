---
plane: Fabric
spotultra_id: "748"
operation_id: Connections_GetConnectionRoleAssignment
capability: connections/admin-connections/get-role-assignment
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 748 — Connections_GetConnectionRoleAssignment

## Use this when

- I have a connection role assignment ID and, as an admin, want to confirm which principal and role it covers.
- I added or updated an assignment as an admin and want to read back its current role.
- I need to check whether a new owner is still `PendingOwner` or has become `Owner`.
