---
plane: Fabric
spotultra_id: "748"
operation_id: Connections_GetConnectionRoleAssignment
capability: connections/admin-connections/get-role-assignment
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 748 — Connections_GetConnectionRoleAssignment

## Operation

GET `/v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one role assignment on a connection by its ID for a Fabric administrator, showing the principal and the connection role it holds.

## What it returns or changes

A read-only call. The response is one assignment: the assignment's `id`, the `principal` (its `id`, `displayName`, `type` and type-specific details) and the `role` (`User`, `UserWithReshare`, `Owner` or `PendingOwner`).

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. No additional limitations are stated. A 429 response carries a `Retry-After` header. The listed error code is `UnknownError`.
