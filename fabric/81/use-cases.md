---
plane: Fabric
spotultra_id: "81"
operation_id: Gateways_DeleteGatewayRoleAssignment
capability: user-access/gateway-role-assignments/delete
method: DELETE
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 81 — Gateways_DeleteGatewayRoleAssignment

## 1. Offboarding a departing team member

An administrator learns a team member is leaving the organization and needs to strip their access to a shared gateway immediately. Deleting the person's role assignment removes their ability to create connections through the gateway right away.

## 2. Decommissioning a retired automation

A service principal that powered a pipeline which has since been retired still has a role assignment on a gateway it no longer needs. Deleting that assignment removes the unused access, tightening the gateway's overall exposure.

## 3. Correcting an accidental grant

An administrator realizes they granted a role to the wrong group while trying to share a gateway with a different team. Deleting the mistaken assignment undoes the error cleanly, without affecting any of the gateway's other role assignments.
