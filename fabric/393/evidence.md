---
plane: Fabric
spotultra_id: "393"
operation_id: Items_CreateKQLDatabase
capability: kql/kql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 393 — Items_CreateKQLDatabase

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "393"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["post"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["post"].description`)
Limitations: to create a KQL database the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/create-kql-database

Creates a KQL database in the specified workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases`.
Request body (`CreateKQLDatabaseRequest`): `displayName` (required) — the database display name, containing alphanumeric characters, underscores, periods, and hyphens only; `creationPayload` — the KQL database creation payload (use `creationPayload` or `definition`, not both); `definition` — the KQL database public definition (use `creationPayload` or `definition`, not both); `description` — maximum length 256 characters; `folderId` — if not specified the database is created with the workspace as its folder; `sensitivityLabelSettings`.
`creationPayload` variants: `ReadWriteDatabaseCreationPayload` (`databaseType: ReadWrite`, `parentEventhouseItemId`) and `ShortcutDatabaseCreationPayload` (`databaseType: Shortcut`, `parentEventhouseItemId`, plus `sourceClusterUri`, `sourceDatabaseName`, and/or `invitationToken` to identify the source database to follow).
201 Created returns the created `KQLDatabase`. 202 Accepted indicates the database is still provisioning, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error codes `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

## Upstream change

The spec copy was brought to `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

That a request takes at most one of `definition` and `creationPayload` is stated on Microsoft's create page (above); sending both was not tested. On 2026-12-25 (UTC), in a development tenant, a create with neither was refused with 400 `KustoDatabaseWithoutEventhouseNotSupported`: the database needs an eventhouse, and only these two can name one. The contract therefore asks for exactly one.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
