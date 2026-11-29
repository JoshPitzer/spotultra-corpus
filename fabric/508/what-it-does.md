---
plane: Fabric
spotultra_id: "508"
operation_id: Items_ListNotebooks
capability: notebook/notebook/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 508 — Items_ListNotebooks

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of notebook items that exist in a specified Fabric workspace. Given a workspace ID, it enumerates every notebook the caller can see in that workspace rather than any single one.

By default the listing is recursive: it includes notebooks in the workspace's root as well as notebooks nested inside folders within the workspace. The `recursive` query parameter can be set to false to list only the notebooks directly in a folder (the workspace root, or a folder named by `rootFolderId`) without descending into nested folders. The `rootFolderId` parameter narrows the listing to a specific folder instead of the whole workspace.

Because a workspace can contain many notebooks, the operation supports pagination: a response may include a `continuationToken` and `continuationUri`, and the caller supplies the `continuationToken` on a follow-up request to retrieve the next page of results.

## What it returns or changes

The response is a `Notebooks` object whose `value` array holds one entry per notebook. Each entry includes the notebook's `id`, `displayName`, `description`, `type` (`Notebook`), `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. This is a read: no tenant state changes as a result of calling it.

## Who can call it and at what scope

Results are scoped to the workspace named by `workspaceId`; the caller sees the notebooks it has permission to see in that workspace, not a tenant-wide listing. The caller must have at least a *viewer* workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response indicates the service rate limit was exceeded; it returns a `Retry-After` header stating how long to wait before retrying. The common error `InvalidItemType` can be returned for an invalid item type. No other limits are stated.
