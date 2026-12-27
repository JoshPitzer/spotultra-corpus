---
plane: Fabric
spotultra_id: "616"
operation_id: Items_CreateSQLDatabase
capability: sql/sql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 616 — Items_CreateSQLDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new SQL database item in the specified Fabric workspace. It provisions a brand-new database rather than reading, changing, or removing one that already exists. The database can be created empty and new, restored from a point in time of an existing source database, or restored from a database that was previously deleted (a Preview capability), depending on the `creationPayload` supplied. A public definition (schema payload) and sensitivity label settings can optionally be supplied at creation time as well.

Because provisioning a database can take time, this operation supports long-running operations: the service may respond immediately with the created item, or it may accept the request and return an operation ID that must be polled until provisioning completes.

## What it returns or changes

This call adds a new SQL database item to the workspace. On success it returns HTTP 201 with the created `SQLDatabase` object — `id`, `displayName`, `description`, `type`, `workspaceId`, and (once populated) `properties` such as `connectionString`, `databaseName`, and `serverFqdn` — or HTTP 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers if provisioning is still in progress. The `displayName` is required; `description`, `folderId`, `creationPayload`, `definition`, and `sensitivityLabelSettings` are optional and shape how the new database is created (for example, `backupRetentionDays` and `collation` under the `New` creation mode, or a source database and restore point under the `Restore` and `RestoreDeletedDatabase` modes).

## Who can call it and at what scope

The new database is created within the single workspace named in the path. The caller must have a *contributor* role on that workspace. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

To create a SQL database, the workspace must be on a supported Fabric capacity. Point-in-time restore from a previously deleted database is currently in Preview. Possible errors include an invalid item type, a display name already in use, a corrupted payload, or the workspace's item limit being exceeded. A 429 response includes a `Retry-After` header. A capacity also limits the number of SQL databases: at the limit a create is refused with `SqlDatabasePerCapacityLimitReached`.
