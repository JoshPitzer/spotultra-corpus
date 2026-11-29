---
plane: Fabric
spotultra_id: "793"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: connections/admin-connections/update-role-assignment
method: PATCH
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 793 — Connections_UpdateConnectionRoleAssignment

## 1. Promoting an existing user to owner

An admin lists a connection's assignments with fabric/747, finds a colleague who already has `UserWithReshare`, and promotes that assignment with fabric/793. The colleague then updates the credentials with fabric/20, and the admin checks the result with fabric/748.

## 2. Taking over after a departure

When a connection owner leaves, an admin promotes the team's service principal, which already has `User`, by updating its assignment with fabric/793.

## 3. Fixing ownership found in an audit

An audit with fabric/745 and fabric/747 finds connections with no owner but with active users; for each one the admin promotes one assignment with fabric/793.
