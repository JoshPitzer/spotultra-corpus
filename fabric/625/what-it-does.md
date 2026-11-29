---
plane: Fabric
spotultra_id: "625"
operation_id: Mirroring_StartMirroring
capability: sql/sql-database-mirroring/start
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 625 — Mirroring_StartMirroring

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts the mirroring of a specific SQL database to OneLake in Fabric. SQL database mirroring to OneLake runs by default, but there are scenarios where it needs to be stopped temporarily — for example, to create a clustered columnstore index on an existing table, which can't be done while mirroring is active — and this operation is what turns mirroring back on once that work is finished. The request targets one database by its workspace ID and database ID and takes no request body.

## What it returns or changes

The database's mirroring-to-OneLake state changes from stopped to running. On success the response is HTTP 200 with no body. Nothing else about the database's properties, schema, or data is changed by this call — it only affects whether the database is actively replicating its changes to OneLake.

## Who can call it and at what scope

The effect is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`ItemNotFound` is returned if the database doesn't exist. A 429 response includes a `Retry-After` header. None stated beyond these.
