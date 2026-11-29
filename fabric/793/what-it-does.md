---
plane: Fabric
spotultra_id: "793"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: connections/admin-connections/update-role-assignment
method: PATCH
path: /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 793 — Connections_UpdateConnectionRoleAssignment

## Operation

PATCH `/v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the role on an existing connection role assignment as a Fabric administrator. The only role this admin operation accepts in the body is `Owner`.

## What it returns or changes

The body carries the new `role`. A write call; it returns 200 with the updated assignment: its `id`, `principal` and `role`. Under the spec's role description, a principal set to `Owner` holds `PendingOwner` until it updates the connection credentials through the connection update operation (fabric/20).

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. No additional limitations are stated. A 429 response carries a `Retry-After` header. The listed error code is `UnknownError`.
