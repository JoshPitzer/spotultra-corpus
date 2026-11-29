---
plane: Fabric
spotultra_id: "83"
operation_id: Gateways_UpdateGatewayRoleAssignment
capability: user-access/gateway-role-assignments/update
method: PATCH
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 83 — Gateways_UpdateGatewayRoleAssignment

## 1. Promoting a trusted user to resharing rights

A gateway administrator decides a long-time collaborator should be able to grant connection-creation rights to new teammates directly, instead of routing every request through the administrator. Updating that person's existing assignment from ConnectionCreator to ConnectionCreatorWithResharing grants the additional capability without disturbing anything else about their access.

## 2. Handing off gateway administration before going on leave

A gateway's sole administrator going on extended leave wants a deputy to take over full responsibility for the gateway while they're away. Updating the deputy's existing assignment to Admin transfers full control immediately.

## 3. Scaling back over-broad access

An access review finds that a service principal was mistakenly given Admin rights on a gateway when it only needs to create connections through it. Updating that assignment down to ConnectionCreator tightens access to what's actually required, without removing the service principal's access altogether.
