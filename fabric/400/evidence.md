---
plane: Fabric
spotultra_id: "400"
operation_id: TableShortcuts_DeleteShortcut
capability: kql/table-shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 400 — TableShortcuts_DeleteShortcut

## Spec source

`tools/sources/authoring/kql/actions/table-shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "400"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/table-shortcuts.json` (spec record)

Deletes a table shortcut under a database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}"]["delete"].summary`)
Permissions: the caller must have *read,write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}"]["delete"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All and OneLake.ReadWrite.All; or Item.ReadWrite.All and OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/table-shortcuts/delete-shortcut

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}`.
URI parameters: `workspaceId` (path, required, uuid), `kqlDatabaseId` (path, required, uuid), `shortcutName` (path, required, string — the name of the shortcut).
Responses: 200 OK on success, with no response body.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `TableShortcutNotFound` — the requested table shortcut was not found.
Sample request deletes a shortcut identified by name from a specific workspace and KQL database, returning a 200 status with no body.
