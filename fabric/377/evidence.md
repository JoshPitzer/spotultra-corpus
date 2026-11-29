---
plane: Fabric
spotultra_id: "377"
operation_id: OneLakeShortcuts_ListShortcuts
capability: onelake/shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 377 — OneLakeShortcuts_ListShortcuts

## Spec source

`tools/sources/authoring/onelake/actions/shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "377"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcuts.json` (spec record)

Returns a list of shortcuts for the item, including all the subfolders exhaustively. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts"]["get"].summary`)
Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/list-shortcuts

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts`, with optional query parameters `parentPath` (the starting path from which to retrieve the shortcuts) and `continuationToken` (a token for retrieving the next page of results).
Response is a `Shortcuts` object containing `value` (an array of `ShortcutTransformFlagged`, each with `name`, `path`, `target`, and an `isShortcutTransform` flag), plus `continuationToken` and `continuationUri` for pagination — both removed from the response once there are no more records.
Each returned shortcut's `target` specifies exactly one destination type: OneLake, AmazonS3, AdlsGen2, GoogleCloudStorage, S3Compatible, Dataverse, ExternalDataShare, AzureBlobStorage, or OneDriveSharePoint.
429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — server cannot find the requested item; `UnknownError`.

### https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts

Shortcuts are objects in OneLake that point to other storage locations, internal or external to OneLake. The location a shortcut points to is its target path; the location where the shortcut appears is its shortcut path.
Shortcuts appear as folders in OneLake and any workload or service with access to OneLake can use them. Shortcuts behave like symbolic links — they are an independent object from the target. Deleting a shortcut leaves the target unaffected; moving, renaming, or deleting the target path can break the shortcut.
Shortcuts can be created in lakehouses, KQL databases, and other supported item types.
Limitations and considerations: each Fabric item supports up to 100,000 shortcuts; a single OneLake path supports up to 10 shortcuts; the maximum number of direct shortcut-to-shortcut links is 5; shortcut names, parent paths, and target paths can't contain "%" or "+" characters; shortcuts don't support non-Latin characters.
