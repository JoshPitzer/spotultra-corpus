---
plane: Fabric
spotultra_id: "23"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: user-access/connection-role-assignments/delete
method: DELETE
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 23 — Connections_DeleteConnectionRoleAssignment

## 1. Offboarding a departing team member

An administrator learns a team member is leaving the organization and needs to strip their access to a shared connection immediately. Deleting the person's role assignment removes their ability to use the connection right away.

## 2. Decommissioning a retired automation

A service principal that powered a pipeline which has since been retired still has a role assignment on a connection it no longer needs. Deleting that assignment removes the unused access, tightening the connection's overall exposure.

## 3. Correcting an accidental grant

An owner realizes they granted a role to the wrong group while trying to share a connection with a different team. Deleting the mistaken assignment undoes the error cleanly, without affecting any of the connection's other role assignments.
