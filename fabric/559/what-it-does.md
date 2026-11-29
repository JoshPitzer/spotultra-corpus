---
plane: Fabric
spotultra_id: "559"
operation_id: Items_ListReflexes
capability: reflexes/reflex/list
method: GET
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 559 — Items_ListReflexes

## Operation

GET `/v1/workspaces/{workspaceId}/reflexes` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

A Reflex is the Fabric item type behind Fabric Activator (Data Activator): an item that holds the configuration needed to connect to data, monitor conditions against it, and trigger actions when those conditions are met. This operation returns the list of Reflex items that exist in a specified workspace — it enumerates the items themselves (their basic properties), not the rules, data connections, or actions configured inside any of them.

By default the listing covers the whole workspace, including items in nested folders. The optional `rootFolderId` parameter narrows the listing to a specific folder, and the optional `recursive` parameter controls whether items in that folder's nested subfolders are included (`true`, the default) or only items directly in the folder (`false`). The operation supports pagination for workspaces with many Reflex items.

## What it returns or changes

The response is a `Reflexes` object with a `value` array of `Reflex` entries. Each entry includes the item's `id`, `displayName`, `description`, `type` (always `Reflex` here), `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity` (if configured), and its `sensitivityLabel` (if one is applied). When more results remain, a `continuationToken` and `continuationUri` are included for fetching the next page. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the specified workspace: the caller must hold at least the *viewer* workspace role on that workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header indicating how long to wait before retrying. The documented error code `InvalidItemType` covers invalid item type conditions. No preview/beta restrictions are stated for this operation.
