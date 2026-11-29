---
plane: Fabric
spotultra_id: "285"
operation_id: Items_ListEventstreams
capability: eventstream/eventstream/list
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 285 — Items_ListEventstreams

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the eventstreams that exist in a specified Fabric workspace. It is a read-only inventory call: given a workspace ID, it enumerates every eventstream item the caller can see in that workspace, rather than any single item's details.

By default the listing is recursive, meaning it includes eventstreams found in the workspace's nested folders as well as its top level. A caller can narrow the scope to a single folder (with or without its nested folders) using the `rootFolderId` and `recursive` parameters. Because a workspace can hold many eventstreams, the operation supports pagination through a `continuationToken`.

## What it returns or changes

The response is a list of eventstream objects, each carrying the item's ID, display name, description, item type, workspace ID, folder ID, applied tags, default identity, and sensitivity label. When more results exist than fit in one page, the response includes a `continuationToken` and `continuationUri` that a caller passes back in to retrieve the next page. The `recursive` parameter controls whether nested-folder eventstreams are included, and `rootFolderId` scopes the listing to a specific folder rather than the whole workspace.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request, not tenant-wide: the caller must hold at least a *viewer* workspace role on that workspace to receive its eventstream list. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principals or managed identities are supported callers.

## Limitations

The response is paginated; large result sets require following the `continuationToken` across multiple requests. The service enforces a rate limit and returns a 429 response with a `Retry-After` header when exceeded. The documented error code InvalidItemType can be returned for the item type filter.
