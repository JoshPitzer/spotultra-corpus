---
plane: Fabric
spotultra_id: "399"
operation_id: TableShortcuts_CreateShortcut
capability: kql/table-shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 399 — TableShortcuts_CreateShortcut

## Spec source

`tools/sources/authoring/kql/actions/table-shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "399"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/table-shortcuts.json` (spec record)

Permissions: the caller must have *read,write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts"]["post"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All and OneLake.ReadWrite.All; or Item.ReadWrite.All and OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/table-shortcuts/create-shortcut

Creates a new table shortcut under a database. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts`.
Request body (`CreateTableShortcutRequest`): `name` (required string; cannot contain `? : / \ " ] [ + # %`), `enableQueryAcceleration` (required boolean), `target` (required `CreatableShortcutTarget`, must specify exactly one of: oneLake, amazonS3, adlsGen2, googleCloudStorage, s3Compatible, azureBlobStorage).
Responses: 201 Created returns the created `TableShortcut`; 202 Accepted means shortcut creation is in progress and returns `Location`, `Retry-After`, and `x-ms-operation-id` headers to track the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `FailureToReserveTableShortcutName` — the KQL Database already has an entity with the shortcut name; `Unauthorized` — caller is not authorized on the KQL database.
Examples show creating shortcuts against each of the six supported target types (AdlsGen2, AmazonS3, Azure Blob Storage, Google Cloud Storage, OneLake, S3 Compatible), each requiring a `connectionId` except OneLake targets (which use `itemId` and `workspaceId` instead) and returning either a 201 with the created shortcut or a 202 with operation-tracking headers.
