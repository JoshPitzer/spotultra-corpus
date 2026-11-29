---
plane: Fabric
spotultra_id: "380"
operation_id: OneLakeShortcuts_DeleteShortcut
capability: onelake/shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 380 — OneLakeShortcuts_DeleteShortcut

## Spec source

`tools/sources/authoring/onelake/actions/shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "380"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcuts.json` (spec record)

Deletes the shortcut but does not delete the destination storage folder. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["delete"].summary`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["delete"].description`)
Common error codes: `ItemNotFound`, `UnknownError`. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/delete-shortcut

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}`.
URI parameters confirm the shortcut is identified by two separate required path parameters rather than a single ID: `shortcutPath` (the path of the shortcut to be deleted) and `shortcutName` (the name of the shortcut to delete), alongside `workspaceId` and `itemId`.
Response: `200 OK` with no body on success.
429 Too Many Requests returns a `Retry-After` header.

### https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts

Shortcuts don't support cascading deletes. Deleting a shortcut deletes only the shortcut object; the data in the shortcut's target stays unchanged. However, if a file or folder is deleted at a path underneath the shortcut (inside the target, rather than the shortcut path itself) and the caller has write permission in the target, that delete does remove the file or folder in the target.
Example given: for a lakehouse path `MyLakehouse\Files\MyShortcut\Foo\Bar` where `MyShortcut` points to an ADLS Gen2 account containing `Foo\Bar`, deleting `MyLakehouse\Files\MyShortcut` removes only the shortcut — the `Foo\Bar` directories in ADLS Gen2 remain unaffected.
