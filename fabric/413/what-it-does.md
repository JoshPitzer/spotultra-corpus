---
plane: Fabric
spotultra_id: "413"
operation_id: Items_GetLakehouse
capability: lakehouse/lakehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 413 — Items_GetLakehouse

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the properties of one specific lakehouse, identified by its ID, within a specified workspace. It gives back the full item record for that single lakehouse — its display name, description, folder placement, tags, sensitivity label, and lakehouse-specific properties such as the OneLake tables and files paths and the SQL analytics endpoint's connection details — without requiring the caller to enumerate every lakehouse in the workspace first.

## What it returns or changes

Returns a single `Lakehouse` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, and a `properties` object with `oneLakeTablesPath`, `oneLakeFilesPath`, `defaultSchema` (present only for schema-enabled lakehouses), and `sqlEndpointProperties` (`connectionString`, `id`, `provisioningStatus`). This operation makes no change to tenant or workspace state — it is a read-only lookup of one item.

## Who can call it and at what scope

The result is scoped to the single lakehouse named in the request — the caller sees only that lakehouse's properties, never a list of lakehouses tenant-wide. The caller must hold *read* permissions for the lakehouse, and must present one of the delegated scopes `Lakehouse.Read.All`, `Lakehouse.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

Requesting a lakehouse ID that does not exist (or that the caller cannot see) returns an `ItemNotFound` error. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded. No plan or preview restrictions are stated.
