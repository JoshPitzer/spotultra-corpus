---
plane: Fabric
spotultra_id: "589"
operation_id: Items_CreateSnowflakeDatabase
capability: databases/snowflake-database/create
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 589 — Items_CreateSnowflakeDatabase

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "589"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/create-snowflake-database

Creates a Snowflake Database item in the specified Fabric workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases.
Request body: `displayName` (required) names the Snowflake Database; `creationPayload` carries the creation details `snowflakeDatabaseName` and `connectionId`; `definition` supplies the Snowflake Database definition as `parts`; `description` and `sensitivityLabelSettings` are also accepted.
Responses: 201 Created returns the created SnowflakeDatabase object. 202 Accepted means the request was accepted and provisioning is in progress, returning Location, x-ms-operation-id, and Retry-After headers to track the long-running operation.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include common error codes InvalidItemType, ItemDisplayNameAlreadyInUse, and CorruptedPayload.
Examples show creating a Snowflake Database with a creation payload (snowflakeDatabaseName and connectionId), with a definition (base64-encoded parts), or with neither — only a display name and description. Fabric refused a create with neither: see Service behaviour.

## Upstream change

The spec copy was brought to `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.

On 2026-12-23 and 2026-12-24 (UTC), in the same tenant, a create with both `definition` and `creationPayload` was refused with 400 `RequestWithDefinitionAndCreationPayloadNotSupported`. A create with neither was refused with 400 `InvalidInput`, although Microsoft's page shows an example of one. The contract therefore requires exactly one of the two. That a create with neither is refused rests on one test in one development tenant.
