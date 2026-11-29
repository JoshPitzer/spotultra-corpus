---
plane: Fabric
spotultra_id: "401"
operation_id: TableShortcuts_GetShortcut
capability: kql/table-shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 401 — TableShortcuts_GetShortcut

## Spec source

`tools/sources/authoring/kql/actions/table-shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "401"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/table-shortcuts.json` (spec record)

Returns the properties of a table shortcut under a database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/table-shortcuts/get-shortcut

Required Delegated Scopes, all of the below are required: KQLDatabase.Read.All or KQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All; and OneLake.Read.All or OneLake.ReadWrite.All.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}`.
URI parameters: `workspaceId` (path, required, uuid), `kqlDatabaseId` (path, required, uuid), `shortcutName` (path, required, string — the name of the shortcut).
Responses: `200` returns a `TableShortcut` holding the shortcut's `name`, its `enableQueryAcceleration` flag and its `target`; the target can point to Azure Blob Storage, ADLS Gen2, Amazon S3, an S3-compatible store, Google Cloud Storage or OneLake.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `TableShortcutNotFound` — the requested table shortcut was not found.
The sample `200 OK` response is a single `TableShortcut` carrying `name` (string), `enableQueryAcceleration` (boolean) and a `target` whose `type` names the destination and whose matching object carries that destination's members, such as `itemId`, `workspaceId` and `path` in the `oneLake` object.
