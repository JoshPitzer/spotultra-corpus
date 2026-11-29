---
plane: Fabric
spotultra_id: "336"
operation_id: Items_ListGraphQuerySets
capability: graph/graph-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 336 — Items_ListGraphQuerySets

## Operation

GET `/v1/workspaces/{workspaceId}/graphQuerySets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the graph querysets that exist in a specified Fabric workspace. A graph queryset is a Fabric item that holds one or more saved graph queries against a graph model. Calling this operation gives back every graph queryset visible to the caller in that workspace, rather than requiring the caller to already know the identifier of the item they want.

By default the listing is recursive: it includes graph querysets in the workspace's root and in any nested folders. The caller can narrow this to a single folder, or scope the listing to a specific root folder rather than the whole workspace. Because a workspace can hold many items, the results are paginated.

## What it returns or changes

Each returned graph queryset includes its item ID, display name, description, item type, workspace ID, folder ID, any applied tags, its default identity, and its sensitivity label if one is set. The response also carries a continuation token and continuation URI for retrieving the next page of results when more graph querysets exist than fit in one response. The `recursive` parameter (default `true`) determines whether nested folders are included; `rootFolderId` narrows the listing to a specific folder instead of the whole workspace.

## Who can call it and at what scope

Results are scoped to the caller: they are limited to graph querysets in the one workspace named in the request, not tenant-wide. The caller must hold at least the *viewer* workspace role in that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

This API supports pagination. If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. No preview/beta flag or plan restriction is stated.
