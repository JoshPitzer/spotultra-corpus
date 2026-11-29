---
plane: Fabric
spotultra_id: "747"
operation_id: Connections_ListConnectionRoleAssignments
capability: connections/admin-connections/list-role-assignments
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 747 — Connections_ListConnectionRoleAssignments

## 1. Finding an orphaned connection's owners

An admin suspects a connection has no active owner. They list its assignments with fabric/747, see that the only `Owner` is a departed user, and add a replacement owner with fabric/809.

## 2. Access audit of a connection

A security team asks who can use a production database connection. An admin lists the assignments with fabric/747 and reports each principal and role, then reads one in detail with fabric/748 when needed.

## 3. Revoking a principal's access

An admin lists a connection's assignments with fabric/747 to find the assignment ID for a service principal that should lose access, then removes it with fabric/732.
