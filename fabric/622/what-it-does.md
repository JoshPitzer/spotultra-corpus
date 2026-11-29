---
plane: Fabric
spotultra_id: "622"
operation_id: Items_RevalidateCMK
capability: sql/sql-database/revalidate-cmk
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 622 — Items_RevalidateCMK

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/revalidateCMK` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation revalidates the customer-managed key (CMK) configured for encrypting a specific SQL database. It triggers a check that the Azure Key Vault (AKV) key currently configured for the database is still accessible, still valid, and still authorized for encryption operations — for example after a key rotation, a permissions change on the key vault, or a suspected access issue. It does not change the database's key configuration itself; it verifies the existing configuration still works.

Because this check can take time to complete, the operation supports long-running operations: the service may respond immediately or accept the request and require polling until the revalidation finishes.

## What it returns or changes

On success the response is HTTP 200 with no body, or HTTP 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers if the revalidation is still in progress. The operation's effect is a refreshed determination of whether the database's configured CMK is currently valid and usable; it does not alter the database's other properties, schema, or data.

## Who can call it and at what scope

The check is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`ItemNotFound` is returned if the database doesn't exist. Additional error codes follow those documented for the SQL encryption-protectors revalidate API. A 429 response includes a `Retry-After` header.
