---
plane: Fabric
spotultra_id: "615"
operation_id: Items_ListSQLDatabases
capability: sql/sql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 615 — Items_ListSQLDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/sqlDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of SQL database items that exist in a given Fabric workspace. It enumerates the SQL databases that have already been created in that workspace rather than any single database's full detail, and it does not create, modify, or remove anything.

The listing can be narrowed to a single folder within the workspace using the `rootFolderId` parameter, and the `recursive` parameter controls whether databases in nested folders are included (the default is to include them). Because a workspace can hold more than one page of databases, the operation supports pagination through a `continuationToken`.

## What it returns or changes

The response is a `SQLDatabases` object containing a `value` array of SQL database entries. Each entry carries the database's `id`, `displayName`, `description`, `type`, and `workspaceId`, along with a `properties` block that includes the `connectionString`, `databaseName`, and `serverFqdn`, and — when available — `earliestRestorePoint`, `latestRestorePoint`, `backupRetentionDays`, and `collation`. A `sensitivityLabel` is included when one is applied. When more results remain than fit in one page, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path — the caller sees only the SQL databases in that workspace, not a tenant-wide inventory. The caller must have at least a *viewer* role on the workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The operation supports pagination via `continuationToken` for workspaces with many databases. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `InvalidItemType` error code can be returned for an invalid item type. No other rate limit, preview, or plan restriction is stated.
