---
plane: Fabric
spotultra_id: "81"
operation_id: Gateways_DeleteGatewayRoleAssignment
capability: user-access/gateway-role-assignments/delete
method: DELETE
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 81 — Gateways_DeleteGatewayRoleAssignment

## Operation

DELETE `/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes an existing role assignment from a gateway entirely, identified by both the gateway's ID and the assignment's own ID. It revokes the named principal's access to the gateway outright — there is no partial removal or role downgrade; the assignment record ceases to exist.

The gateway itself is not deleted or otherwise affected; only the one named role assignment is removed.

## What it returns or changes

On success, the specified role assignment is removed from the gateway, and the principal it named no longer holds any role granted by that assignment. The response carries no body — only a success status.

## Who can call it and at what scope

The effect is scoped to the single gateway and single assignment named in the path, not tenant-wide: the caller must have *Admin* role on that specific gateway. The required delegated scope is `Gateway.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
