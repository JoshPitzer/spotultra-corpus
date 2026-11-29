---
plane: Fabric
spotultra_id: "731"
operation_id: Connections_DeleteConnection
capability: connections/admin-connections/delete
method: DELETE
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 731 — Connections_DeleteConnection

## Operation

DELETE `/v1/admin/connections/{connectionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a connection from the tenant as a Fabric administrator, without the caller needing ownership of the connection or admin rights on its gateway.

## What it returns or changes

A write call that removes the connection identified by `connectionId`. Success returns 200 with no body. The deletion is not described as reversible.

## Who can call it and at what scope

The scope is tenant-wide administration: the caller must be a Fabric administrator or authenticate with a service principal, and needs no role on the connection itself. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Fabric tenant admin connection management is in Preview. The spec states no other limitations. A 429 response carries a `Retry-After` header. The listed error code is `EntityNotFound` when the connection does not exist.
