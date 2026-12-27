---
plane: Fabric
spotultra_id: "902"
operation_id: Items_CreatePostgreSQLDatabase
capability: databases/postgresql-database/create-postgre-sql-database
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 902 — Items_CreatePostgreSQLDatabase

## Spec source

`tools/sources/authoring/databases/actions/postgresql-database.json` — the operation located by `"x-spotultra-spotultra-id": "902"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `postgreSQLDatabase/swagger.json` paths["/workspaces/{workspaceId}/postgreSQLDatabases"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/postgreSQLDatabase/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, a create with a definition and one with only a name were refused with 403 `FeatureNotAvailable`. The error does not give the cause; Microsoft's limitations page lists the regions where the feature is offered.
