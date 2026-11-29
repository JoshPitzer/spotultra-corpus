---
plane: Fabric
spotultra_id: "747"
operation_id: Connections_ListConnectionRoleAssignments
capability: connections/admin-connections/list-role-assignments
method: GET
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 747 — Connections_ListConnectionRoleAssignments

## Operation

GET `/v1/admin/connections/{connectionId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the role assignments on one connection for a Fabric administrator, showing which principals hold which connection role, without the caller needing a role on the connection.

## What it returns or changes

A read-only call. The response has a `value` array; each entry has the assignment's `id`, the `principal` (its `id`, `displayName`, `type` and type-specific details) and the `role` (`User`, `UserWithReshare`, `Owner` or `PendingOwner`). It supports pagination: `continuationToken` and `continuationUri` are returned when more entries remain, and the token goes back in the `continuationToken` query parameter.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. No additional limitations are stated. A 429 response carries a `Retry-After` header. The listed error code is `UnknownError`.
