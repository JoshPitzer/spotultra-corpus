---
plane: Fabric
spotultra_id: "82"
operation_id: Gateways_GetGatewayRoleAssignment
capability: user-access/gateway-role-assignments/get
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 82 — Gateways_GetGatewayRoleAssignment

## Operation

GET `/v1/gateways/{gatewayId}/roleAssignments/{gatewayRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves a single, already-known role assignment on a gateway, identified by both the gateway's ID and the role assignment's own ID. It answers exactly one question — what role does this specific assignment currently grant, and to whom — without returning any other assignments on the gateway.

It is a read-only lookup used when the assignment ID is already known, typically because it was captured from a prior list or add call.

## What it returns or changes

The response is a single `GatewayRoleAssignment` record: its object ID, the principal it names (with the principal's own ID, display name, and type), and the gateway role currently held — `ConnectionCreator`, `ConnectionCreatorWithResharing`, or `Admin`. Nothing on the gateway is changed by this call.

## Who can call it and at what scope

The result is scoped to the single gateway and single assignment named in the path, not tenant-wide: the caller must have *ConnectionCreator* or higher role on that gateway. The required delegated scope is `Gateway.Read.All` or `Gateway.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
