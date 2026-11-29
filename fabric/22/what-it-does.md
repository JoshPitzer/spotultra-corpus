---
plane: Fabric
spotultra_id: "22"
operation_id: Connections_AddConnectionRoleAssignment
capability: user-access/connection-role-assignments/add
method: POST
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 22 — Connections_AddConnectionRoleAssignment

## Operation

POST `/v1/connections/{connectionId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation grants a new role on a specific connection to a principal — a user, a security group, a service principal, a service principal profile, or the entire tenant. It is used the first time a principal needs access to that connection; it does not modify a role a principal already holds.

The caller supplies the principal to grant access to and the connection role to give it: `User` (use the connection), `UserWithReshare` (use it and grant it to others), or `Owner` (full ownership access). The connection is identified by its connection ID in the path.

## What it returns or changes

On success, this adds one new role assignment record on the connection and returns that record — its own object ID, the principal it names, and the role granted. The response also carries a `Location` header pointing at the URL of the newly created assignment. This is a tenant-state change: the named principal gains the specified access to the connection going forward.

## Who can call it and at what scope

The effect is scoped to the single connection named in the path, not tenant-wide: the caller must have *UserWithReshare* or higher role on that specific connection, or be an *Admin* on the gateway the connection is bound to. The required delegated scope is `Connection.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. A request missing a required parameter returns a BadRequest error. No other limitations are stated.
