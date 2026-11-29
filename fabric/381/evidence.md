---
plane: Fabric
spotultra_id: "381"
operation_id: OneLakeShortcuts_GetShortcut
capability: onelake/shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 381 — OneLakeShortcuts_GetShortcut

## Spec source

`tools/sources/authoring/onelake/actions/shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "381"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcuts.json` (spec record)

Returns shortcut properties. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["get"].summary`)
Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["get"].description`)
Common error codes: `ItemNotFound`, `UnknownError`. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/get-shortcut

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}`.
URI parameters confirm the shortcut is identified by two separate required path parameters rather than a single ID: `shortcutPath` (the creation path of the shortcut) and `shortcutName` (the name of the shortcut), alongside `workspaceId` and `itemId`.
Response: `200 OK` with a `Shortcut` object — `name`, `path`, `target` (naming exactly one destination type: OneLake, AmazonS3, AdlsGen2, GoogleCloudStorage, S3Compatible, Dataverse, ExternalDataShare, AzureBlobStorage, or OneDriveSharePoint, with that destination's connection details), and an optional `transform` (for example `csvToDelta`, when the shortcut applies one).
429 Too Many Requests returns a `Retry-After` header.
