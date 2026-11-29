---
plane: Fabric
spotultra_id: "637"
operation_id: Items_ListUserDataFunctions
capability: user-data-functions/user-data-function/list
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 637 — Items_ListUserDataFunctions

## Operation

GET `/v1/workspaces/{workspaceId}/userDataFunctions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of User Data Function items that exist in a given Fabric workspace. A User Data Function is a Fabric item type that hosts a collection of user-authored functions; this call enumerates the User Data Function items themselves — their identity and item-level properties — not the individual functions defined inside any one of them, and not their code.

By default the listing covers the whole workspace, including nested folders. The caller can narrow the scope with `rootFolderId` to list only the items under a specific folder, and can use `recursive: false` to list only the items directly in that folder rather than also descending into its subfolders. The call supports pagination, so a workspace with many items is retrieved page by page using a continuation token.

## What it returns or changes

The response is a `UserDataFunctions` object containing a `value` array of `UserDataFunction` items. Each item can carry its `id`, `displayName`, `description`, item `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also carries a `continuationToken` and/or `continuationUri` for fetching the next page; these are absent once there are no more records. Nothing in the tenant or workspace is changed by this call. The optional `recursive` and `rootFolderId` query parameters alter which items are included, and `continuationToken` alters which page of results is returned.

## Who can call it and at what scope

Results are scoped to the workspace named in the request, not tenant-wide: the operation lists the User Data Functions in one specified workspace. The caller must have at least a *viewer* workspace role, and must hold the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

The API supports pagination for large result sets. Common error code: `InvalidItemType` — invalid item type. A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. No other rate limits, preview/beta flags, or plan restrictions are stated.
