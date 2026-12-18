---
plane: Fabric
spotultra_id: "890"
operation_id: Items_UpdatePostgreSQLDatabase
capability: databases/postgresql-database/update-postgre-sql-database
method: PATCH
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 890 — Items_UpdatePostgreSQLDatabase

## Spec source

`tools/sources/authoring/databases/actions/postgresql-database.json` — the operation located by `"x-spotultra-spotultra-id": "890"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `postgreSQLDatabase/swagger.json` paths["/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}"].patch
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/postgreSQLDatabase/swagger.json

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `postgreSQLDatabase.UpdatePostgreSQLDatabaseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.
