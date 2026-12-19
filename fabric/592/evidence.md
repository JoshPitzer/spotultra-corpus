---
plane: Fabric
spotultra_id: "592"
operation_id: Items_UpdateSnowflakeDatabase
capability: databases/snowflake-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 592 — Items_UpdateSnowflakeDatabase

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "592"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Update properties of the Snowflake Database item. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["patch"].summary`)
Permissions: the caller must have read and write permissions for the Snowflake database. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/update-snowflake-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}.
Request body: description — the description of the Snowflake Database; displayName — the display name of the Snowflake Database.
Response 200 OK returns the updated SnowflakeDatabase object.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include the common error code ItemNotFound.
Example sends `PATCH /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}` with the optional string members `displayName` and `description`, and the 200 response reflects the new values while the `properties` members (`snowflakeDatabaseName`, `onelakeTablesPath`, `snowflakeVolumePath`, `sqlEndpointProperties`, `defaultSchema`) remain unchanged.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `snowflakeDatabase.UpdateSnowflakeDatabaseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
