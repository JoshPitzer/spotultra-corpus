---
plane: Fabric
spotultra_id: "23"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: user-access/connection-role-assignments/delete
method: DELETE
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 23 — Connections_DeleteConnectionRoleAssignment

## Operation

DELETE `/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes an existing role assignment from a connection entirely, identified by both the connection's ID and the assignment's own ID. It revokes the named principal's access to the connection outright — there is no partial removal or role downgrade; the assignment record ceases to exist.

The connection itself is not deleted or otherwise affected; only the one named role assignment is removed.

## What it returns or changes

On success, the specified role assignment is removed from the connection, and the principal it named no longer holds any role granted by that assignment. The response carries no body — only a success status.

## Who can call it and at what scope

The effect is scoped to the single connection and single assignment named in the path, not tenant-wide: the caller must be an *Owner* of the connection, or be an *Admin* on the gateway the connection is bound to. The required delegated scope is `Connection.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
