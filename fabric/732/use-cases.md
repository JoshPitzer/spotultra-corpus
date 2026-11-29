---
plane: Fabric
spotultra_id: "732"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: connections/admin-connections/delete-role-assignment
method: DELETE
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 732 — Connections_DeleteConnectionRoleAssignment

## 1. Removing access after an access review

A review flags a user who should not use a finance connection. An admin lists the connection's assignments with fabric/747, confirms the assignment with fabric/748, and removes it with fabric/732.

## 2. Cleaning up a retired service principal

A service principal is decommissioned. An admin goes through the connections from fabric/745, finds its assignments with fabric/747, and deletes each with fabric/732.

## 3. Completing an ownership handover

After a new owner was added with fabric/809 and became `Owner`, the admin removes the previous owner's assignment with fabric/732.
