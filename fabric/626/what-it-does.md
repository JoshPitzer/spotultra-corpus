---
plane: Fabric
spotultra_id: "626"
operation_id: Mirroring_StopMirroring
capability: sql/sql-database-mirroring/stop
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 626 — Mirroring_StopMirroring

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/stopMirroring` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation stops the mirroring of a specific SQL database to OneLake in Fabric. SQL database mirroring to OneLake runs by default, but certain operations on the database — such as creating a clustered columnstore index on an existing table — cannot be performed while mirroring is active, so mirroring needs to be paused first. This operation is what pauses it. The request targets one database by its workspace ID and database ID and takes no request body.

## What it returns or changes

The database's mirroring-to-OneLake state changes from running to stopped. On success the response is HTTP 200 with no body. No other property, schema, or data of the database is changed by this call — only whether it is actively replicating changes to OneLake.

## Who can call it and at what scope

The effect is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`ItemNotFound` is returned if the database doesn't exist. A 429 response includes a `Retry-After` header. None stated beyond these.
