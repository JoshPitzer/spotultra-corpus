---
plane: Fabric
spotultra_id: "24"
operation_id: Connections_GetConnectionRoleAssignment
capability: user-access/connection-role-assignments/get
method: GET
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 24 — Connections_GetConnectionRoleAssignment

## Operation

GET `/v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves a single, already-known role assignment on a connection, identified by both the connection's ID and the role assignment's own ID. It answers exactly one question — what role does this specific assignment currently grant, and to whom — without returning any other assignments on the connection.

It is a read-only lookup used when the assignment ID is already known, typically because it was captured from a prior list or add call.

## What it returns or changes

The response is a single `ConnectionRoleAssignment` record: its object ID, the principal it names (with the principal's own ID, display name, and type), and the connection role currently held — `User`, `UserWithReshare`, or `Owner`. Nothing on the connection is changed by this call.

## Who can call it and at what scope

The result is scoped to the single connection and single assignment named in the path, not tenant-wide: the caller must have *User* or higher role on that connection, or be an *Admin* on the gateway the connection is bound to. The required delegated scope is `Connection.Read.All` or `Connection.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. No other limitations are stated.
