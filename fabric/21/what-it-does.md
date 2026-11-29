---
plane: Fabric
spotultra_id: "21"
operation_id: Connections_ListConnectionRoleAssignments
capability: user-access/connection-role-assignments/list
method: GET
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 21 — Connections_ListConnectionRoleAssignments

## Operation

GET `/v1/connections/{connectionId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every role assignment currently held on one specific connection, identified by its connection ID in the path. Each entry names a principal — a user, a security group, a service principal, a service principal profile, or the entire tenant — and the role that principal holds on that connection.

The result is a flat list rather than a hierarchy: it does not distinguish how a principal came to hold the role, only that it currently holds it. The call is read-only and supports pagination, so a connection with many assignments can be retrieved page by page using a continuation token.

## What it returns or changes

Each returned assignment carries the assignment's own object ID, the assigned principal (with its ID, display name, and type), and the connection role held — `User`, `UserWithReshare`, or `Owner`. When more assignments remain than fit in one page, the response includes a `continuationToken` and `continuationUri` for fetching the next page; the optional `continuationToken` query parameter is used to request that next page. Nothing on the connection is changed by this call.

## Who can call it and at what scope

Results are scoped to the single connection named in the path, not tenant-wide: the caller must have *User* or higher role on that specific connection, or be an *Admin* on the gateway that the connection is bound to. The required delegated scope is `Connection.Read.All` or `Connection.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. The response supports pagination via `continuationToken`. No other limitations are stated.
