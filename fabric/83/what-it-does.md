---
plane: Fabric
spotultra_id: "83"
operation_id: Gateways_UpdateGatewayRoleAssignment
capability: user-access/gateway-role-assignments/update
method: PATCH
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 83 — Gateways_UpdateGatewayRoleAssignment

## Operation

PATCH `/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the role held by an existing role assignment on a gateway, identified by both the gateway's ID and the assignment's own ID. It is used to raise or lower a principal's existing access — for example moving someone from `ConnectionCreator` to `ConnectionCreatorWithResharing`, or to `Admin` — without removing and recreating the assignment.

The principal named by the assignment does not change; only the role value does. The gateway and the assignment must already exist.

## What it returns or changes

The request body supplies the new `role` (`ConnectionCreator`, `ConnectionCreatorWithResharing`, or `Admin`). On success, the gateway's stored role for that assignment changes to the new value, and the response returns the updated assignment — its object ID, the (unchanged) principal, and the new role.

## Who can call it and at what scope

The effect is scoped to the single gateway and single assignment named in the path, not tenant-wide: the caller must have *Admin* role on that specific gateway. The required delegated scope is `Gateway.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
