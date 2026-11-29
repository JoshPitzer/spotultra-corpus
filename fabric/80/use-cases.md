---
plane: Fabric
spotultra_id: "80"
operation_id: Gateways_AddGatewayRoleAssignment
capability: user-access/gateway-role-assignments/add
method: POST
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 80 — Gateways_AddGatewayRoleAssignment

## 1. Onboarding a new team member to a shared gateway

An IT administrator adds a newly joined data engineer to the team's on-premises gateway so the engineer can start creating connections through it right away. Granting the ConnectionCreator role gives the engineer exactly the access needed without a broader provisioning process.

## 2. Letting a group create and reshare connection access

A gateway administrator wants a specific group of trusted users to be able to create connections through the gateway and let their own teammates do the same. Granting that group the ConnectionCreatorWithResharing role lets its members extend that ability on their own.

## 3. Adding a second gateway administrator

A gateway's sole administrator wants a backup administrator in place before going on leave. Granting the Admin role to a trusted colleague on the gateway gives that colleague full administrative control while the primary administrator is away.
