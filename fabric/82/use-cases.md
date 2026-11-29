---
plane: Fabric
spotultra_id: "82"
operation_id: Gateways_GetGatewayRoleAssignment
capability: user-access/gateway-role-assignments/get
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 82 — Gateways_GetGatewayRoleAssignment

## 1. Confirming a grant right after creating it

An administrator just added a colleague to a gateway and captured the returned assignment ID. Fetching that specific assignment confirms the exact role recorded for that colleague, without pulling the gateway's entire assignment list.

## 2. Investigating a specific access-related support ticket

A support engineer receives a ticket referencing a particular gateway role assignment ID reported by another system. Fetching that assignment directly returns exactly what role it grants and to whom, resolving the ticket without extra lookups.

## 3. Re-verifying a known assignment before an update

Before changing or removing a role assignment, an administrator wants to confirm its current role first, using the assignment ID already on hand from an earlier list. Fetching that one assignment gives an up-to-date, authoritative answer immediately before acting on it.
