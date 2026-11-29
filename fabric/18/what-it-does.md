---
plane: Fabric
spotultra_id: "18"
operation_id: Connections_DeleteConnection
capability: connections/connections/delete
method: DELETE
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 18 — Connections_DeleteConnection

## Operation

DELETE `/v1/connections/{connectionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a single connection, identified by its `connectionId`. Once deleted, the connection's stored endpoint details and credentials are gone; any Fabric or Power BI item still bound to it (a semantic model or dataflow, for example) would no longer be able to use it to reach the underlying data source.

## What it returns or changes

This is a write operation: it removes the specified connection from the tenant. A successful call returns 200 OK with no response body — there is nothing further to read back. The change is not reversible through this API; the connection object and its credentials are gone once deleted.

## Who can call it and at what scope

The action is scoped to the specific connection identified by `connectionId`, not tenant-wide. The caller must have owner permission for that connection, or admin permission for the gateway the connection uses. The required delegated scope is Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a `Retry-After` header. The call fails with EntityNotFound if the connection doesn't exist, or InsufficientPermissionsToManageConnection if the caller lacks owner or gateway-admin permission for it.
