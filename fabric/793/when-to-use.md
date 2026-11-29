---
plane: Fabric
spotultra_id: "793"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: connections/admin-connections/update-role-assignment
method: PATCH
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 793 — Connections_UpdateConnectionRoleAssignment

## Use this when

- A principal already has `User` or `UserWithReshare` on a connection and I, as admin, need to promote it to owner.
- The connection's owner has left and an existing user of the connection should take over.
- I'm restoring ownership on a connection without deleting and recreating the principal's assignment.
