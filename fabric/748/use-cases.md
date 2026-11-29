---
plane: Fabric
spotultra_id: "748"
operation_id: Connections_GetConnectionRoleAssignment
capability: connections/admin-connections/get-role-assignment
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 748 — Connections_GetConnectionRoleAssignment

## 1. Checking ownership transfer progress

An admin added an owner with fabric/809. The assignment starts as `PendingOwner` until the principal updates the connection credentials. Later the admin reads the assignment with fabric/748 to see whether the role is now `Owner`.

## 2. Verifying an assignment before removing it

An admin finds a suspicious assignment ID in the fabric/747 list, reads it with fabric/748 to confirm the principal, and then removes it with fabric/732.

## 3. Confirming a role change

After changing an assignment with fabric/793, an admin reads it back with fabric/748 to record the result in an audit log.
