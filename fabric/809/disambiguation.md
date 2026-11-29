---
plane: Fabric
spotultra_id: "809"
operation_id: Connections_AddConnectionRoleAssignment
capability: connections/admin-connections/add-role-assignment
method: POST
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 809 — Connections_AddConnectionRoleAssignment

## Commonly confused with

### Fabric 22 — Connections_AddConnectionRoleAssignment

The non-admin add needs `UserWithReshare` or higher on the connection or gateway admin rights, accepts groups, and can grant `User`, `UserWithReshare` or `Owner`; the admin add works on any connection but can grant only `Owner` and rejects groups.

Choose Fabric 22 when: you have your own role on the connection and need to grant `User` or `UserWithReshare`, or grant a group.

### Fabric 793 — Connections_UpdateConnectionRoleAssignment

The admin update changes the role on an existing assignment instead of creating a new one.

Choose Fabric 793 when: the principal already has an assignment on the connection.

### Fabric 20 — Connections_UpdateConnection

Connections_UpdateConnection changes the connection itself, including its credentials; a `PendingOwner` uses it to complete the ownership transfer.

Choose Fabric 20 when: you are the pending owner finishing the transfer by updating credentials.
