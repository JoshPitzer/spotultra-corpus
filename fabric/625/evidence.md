---
plane: Fabric
spotultra_id: "625"
operation_id: Mirroring_StartMirroring
capability: sql/sql-database-mirroring/start
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 625 — Mirroring_StartMirroring

## Spec source

`tools/sources/authoring/sql/actions/sql-database-mirroring.json` — the operation located by `"x-spotultra-spotultra-id": "625"` on the Fabric plane.

## Documentation sources

### https://learn.microsoft.com/en-us/fabric/database/sql/start-stop-mirroring-api

Describes using the Fabric REST API to start and stop mirroring from a SQL database to OneLake in Fabric.
SQL database mirroring to OneLake is always running by default; there are scenarios where mirroring needs to be stopped and later restarted — for example, to allow creating clustered columnstore indexes on an existing table, which cannot be created while mirroring is running.
The exact interface confirmed against this operation's own spec record: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/startMirroring`.
Prerequisites described for using the REST API in this workflow: an existing Fabric capacity, an existing or new Fabric workspace, and membership in the Admin or Member role for the workspace.
The example script obtains a Fabric access token (resource `https://api.fabric.microsoft.com`) and issues a POST request to the `startMirroring` URL for the given workspace and database IDs, with no request body.

### `tools/sources/authoring/sql/actions/sql-database-mirroring.json` (spec record)

Summary: "Starts the mirroring of the specified SQL database."
Permissions: the caller must have *read and write* permissions for the SQL database.
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Responses: 200 — request completed successfully. 429 — rate limit exceeded, with a `Retry-After` header. Default error: `ItemNotFound` — the requested item was not found.
