---
plane: Fabric
spotultra_id: "882"
operation_id: ComputeSettings_GetComputeSettings
capability: sql/sql-database/get-compute-settings
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 882 — ComputeSettings_GetComputeSettings

## Operation

GET `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Reads the compute settings of a Fabric SQL database: its current maximum vCore ceiling and the maximum vCore values it can be resized to. The ceiling is an upper limit on compute, not a fixed allocation the database always gets.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has `maxVCores` (the ceiling currently fully enforced across the database's compute components) and `supportedMaxVCores` (a non-empty list of the targets this database accepts). `ItemNotFound` is returned when the database does not exist or the caller cannot access it.

## Who can call it and at what scope

The read is scoped to one SQL database in one workspace. The caller needs *reader* or higher item permission on the database. Delegated scopes: SQLDatabase.Read.All, SQLDatabase.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

SQL database compute resizing is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
