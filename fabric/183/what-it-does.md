---
plane: Fabric
spotultra_id: "183"
operation_id: Items_ListDataAgents
capability: agents/data-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 183 — Items_ListDataAgents

## Operation

GET `/v1/workspaces/{workspaceId}/dataAgents` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of DataAgent items that exist in a specified Fabric workspace. A DataAgent is a Fabric item type that lets people query data conversationally; this call inventories which of these agents a workspace currently holds, without opening or changing any one of them.

By default the listing walks the workspace's folder structure recursively, returning DataAgents in the workspace root and in every nested folder. Callers can narrow the scope to a single folder, or filter to a specific root folder other than the workspace itself.

Results are paged. When more DataAgents exist than fit in one response, the response carries a continuation token and continuation URI that the caller uses to fetch the next page.

## What it returns or changes

Each returned DataAgent entry carries its item ID, display name, description, item type, workspace ID, folder ID, any applied tags, its default identity, its sensitivity label, and DataAgent-specific properties — notably `publishedDescription`, the description shown when the agent appears in other experiences once it has been published. The `properties` object and `publishedDescription` are absent for an unpublished DataAgent.

Optional parameters change what is returned, not what exists: `recursive` controls whether nested folders are included, and `rootFolderId` re-anchors the listing to a specific folder instead of the workspace root. `continuationToken` resumes a paged listing. No tenant state changes as a result of this call.

## Who can call it and at what scope

The caller must hold at least a *viewer* role on the workspace being listed. This is caller-scoped: it operates on the single workspace named in the path and returns only what that caller's role permits, not a tenant-wide inventory of DataAgents across workspaces. It requires the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The response is paginated; large workspaces may require multiple requests using the continuation token. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. No plan, capacity, or preview restrictions are stated for this operation.
