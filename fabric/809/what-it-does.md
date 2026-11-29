---
plane: Fabric
spotultra_id: "809"
operation_id: Connections_AddConnectionRoleAssignment
capability: connections/admin-connections/add-role-assignment
method: POST
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 809 — Connections_AddConnectionRoleAssignment

## Operation

POST `/v1/admin/connections/{connectionId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Adds a role assignment on a connection as a Fabric administrator, used to give a principal ownership of a connection. The only role this admin operation can grant is `Owner`.

The body names the `principal` (its `id` and `type`, with type-specific details) and the `role`. A principal granted `Owner` is first given `PendingOwner`; ownership becomes effective only after that principal updates the connection credentials through the connection update operation (fabric/20).

## What it returns or changes

A write call that creates one role assignment. It returns 201 with the new assignment (its `id`, `principal` and `role`) and a `Location` header with the URL of the new assignment.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. The Group principal type is not supported for this operation (error `UnsupportedPrincipalType`); `InvalidInput` is returned when a required parameter is missing. No additional limitations are stated. A 429 response carries a `Retry-After` header.
