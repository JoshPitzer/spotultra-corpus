---
plane: Fabric
spotultra_id: "732"
operation_id: Connections_DeleteConnectionRoleAssignment
capability: connections/admin-connections/delete-role-assignment
method: DELETE
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 732 — Connections_DeleteConnectionRoleAssignment

## Operation

DELETE `/v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one role assignment from a connection as a Fabric administrator, revoking that principal's role on the connection. The connection itself is kept.

## What it returns or changes

A write call that deletes the assignment identified by `connectionRoleAssignmentId` on the given connection. Success returns 200 with no body.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. No additional limitations are stated. A 429 response carries a `Retry-After` header. The listed error code is `UnknownError`.
