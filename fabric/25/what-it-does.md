---
plane: Fabric
spotultra_id: "25"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: user-access/connection-role-assignments/update
method: PATCH
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 25 — Connections_UpdateConnectionRoleAssignment

## Operation

PATCH `/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the role held by an existing role assignment on a connection, identified by both the connection's ID and the assignment's own ID. It is used to raise or lower a principal's existing access — for example moving someone from `User` to `UserWithReshare`, or to `Owner` — without removing and recreating the assignment.

The principal named by the assignment does not change; only the role value does. The connection and the assignment must already exist.

## What it returns or changes

The request body supplies the new `role` (`User`, `UserWithReshare`, or `Owner`). On success, the connection's stored role for that assignment changes to the new value, and the response returns the updated assignment — its object ID, the (unchanged) principal, and the new role.

## Who can call it and at what scope

The effect is scoped to the single connection and single assignment named in the path, not tenant-wide: the caller must be an *Owner* of the connection, or be an *Admin* on the gateway the connection is bound to. The required delegated scope is `Connection.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
