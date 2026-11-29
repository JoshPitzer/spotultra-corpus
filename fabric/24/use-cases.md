---
plane: Fabric
spotultra_id: "24"
operation_id: Connections_GetConnectionRoleAssignment
capability: user-access/connection-role-assignments/get
method: GET
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 24 — Connections_GetConnectionRoleAssignment

## 1. Confirming a grant right after creating it

An administrator just added a coworker to a connection and captured the returned assignment ID. Fetching that specific assignment confirms the exact role recorded for that coworker, without pulling the connection's entire assignment list.

## 2. Investigating a specific access-related support ticket

A support engineer receives a ticket referencing a particular connection role assignment ID reported by another system. Fetching that assignment directly returns exactly what role it grants and to whom, resolving the ticket without extra lookups.

## 3. Re-verifying a known assignment before an update

Before changing or removing a role assignment, an administrator wants to confirm its current role first, using the assignment ID already on hand from an earlier list. Fetching that one assignment gives an up-to-date, authoritative answer immediately before acting on it.
