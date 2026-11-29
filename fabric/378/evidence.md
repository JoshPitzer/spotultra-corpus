---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## Spec source

`tools/sources/authoring/onelake/actions/shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "378"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcuts.json` (spec record)

Creates a new shortcut or updates an existing shortcut. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts"]["post"].summary`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts"]["post"].description`)
Common error codes: `ItemNotFound`, `UnknownError`. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/create-shortcut

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts`, with optional query parameter `shortcutConflictPolicy`.
Request body (`CreateShortcutRequest`, required): `name` gives the shortcut's name; `path` sets out the shortcut's location in full, with `Files` or `Tables` among its parts; `target` is a `CreatableShortcutTarget` that names exactly one source, chosen from ADLS Gen2, Amazon S3, Azure Blob Storage, Dataverse, Google Cloud Storage, OneDrive/SharePoint, OneLake and S3 compatible.
`shortcutConflictPolicy` defines the action to take when a shortcut with the same name and path already exists; the default is `Abort`. Values: `Abort` (cancels creation), `GenerateUniqueName` (creates with a new unique name), `CreateOrOverwrite` (overwrites the existing shortcut, or creates it if absent), `OverwriteOnly` (overwrites the existing shortcut). Additional policy types may be added over time.
Responses: `201 Created` (Shortcut successfully created) or `200 OK` (successfully updated) — both return a `Location` header with the URL of the shortcut and a `Shortcut` body (`name`, `path`, `target`, optional `transform`).
429 Too Many Requests returns a `Retry-After` header.
