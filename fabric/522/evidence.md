---
plane: Fabric
spotultra_id: "522"
operation_id: OneLakeShortcuts_ResetShortcutCache
capability: onelake/shortcut-cache/reset
method: POST
path: /v1/workspaces/{workspaceId}/onelake/resetShortcutCache
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 522 — OneLakeShortcuts_ResetShortcutCache

## Spec source

`tools/sources/authoring/onelake/actions/shortcut-cache.json` — the operation located by `"x-spotultra-spotultra-id": "522"` on the Fabric plane. This file contains exactly one operation.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcut-cache.json` (spec record)

"Deletes any cached files that were stored while reading from shortcuts. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/onelake/resetShortcutCache"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/resetShortcutCache"]["post"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/onelake/resetShortcutCache"]["post"].description`)
200 OK: "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/onelake/resetShortcutCache"]["post"].responses["200"].description`)
202 Accepted: "Request accepted. Cache reset is in progress," (`paths["/v1/workspaces/{workspaceId}/onelake/resetShortcutCache"]["post"].responses["202"].description`) with headers `Location` (string, operation status URL), `x-ms-operation-id` (uuid, used to track the long-running operation and get its result), and `Retry-After` (integer, seconds to wait before retrying).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/reset-shortcut-cache

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/resetShortcutCache`, with a single required path parameter `workspaceId` (uuid). No request body.
Sample response shows a 202 with a `Location` header pointing at `/v1/operations/{operationId}`, matching the long-running-operation pattern for tracking completion.
429 response: the service rate limit was exceeded; `Retry-After` header returned.
Other documented error codes: `ItemNotFound` (server cannot find the requested item), `UnknownError`.

For context, not as a formal sibling target: `tools/sources/authoring/onelake/actions/shortcuts.json` (a different action file) defines a separate family of item-scoped shortcut operations under the same `OneLakeShortcuts` tag — `OneLakeShortcuts_ListShortcuts` (id 377), `OneLakeShortcuts_CreateShortcut` (id 378), `OneLakeShortcuts_CreatesShortcutsInBulk` (id 379), `OneLakeShortcuts_GetShortcut` (id 381), and `OneLakeShortcuts_DeleteShortcut` (id 380). Those operations manage the shortcut definitions themselves (a shortcut being a pointer to data stored elsewhere) for one item at a time, while this workspace-scoped operation only clears the cached file contents that shortcuts have already read, without touching any shortcut definition.
