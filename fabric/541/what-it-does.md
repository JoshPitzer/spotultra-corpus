---
plane: Fabric
spotultra_id: "541"
operation_id: Items_ListOrgAppAudiences
capability: apps/org-app-audiences/list
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 541 — Items_ListOrgAppAudiences

## Operation

GET `/v1/workspaces/{workspaceId}/orgAppAudiences` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of OrgAppAudience items that exist in a given Fabric workspace. An OrgAppAudience is a Fabric item type (`OrgAppAudience`) associated with organizational apps. The call enumerates every OrgAppAudience the caller can see in the workspace rather than any single item.

By default the listing walks the whole workspace, including nested folders, but the caller can narrow it: the `recursive` parameter switches between "this folder and everything nested under it" and "just this folder," and `rootFolderId` re-anchors the search to a specific folder instead of the workspace root. Because a workspace can hold more OrgAppAudiences than fit in one response, the operation is pageable — a returned `continuationToken` (and matching `continuationUri`) is passed back in on the next call to keep retrieving results until no token is returned.

## What it returns or changes

Each result entry carries the item's `id`, `displayName`, `description`, `type` (`OrgAppAudience`), the `workspaceId` it belongs to, and, when one is applied, its `sensitivityLabel`. The response envelope also carries `continuationToken` and `continuationUri` whenever there is another page to fetch; these two fields are absent once the last page has been returned. Nothing in the tenant is changed — this is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request, not tenant-wide: the caller must hold at least a *viewer* role on that workspace, and only OrgAppAudiences within it are returned. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header specifying how long to wait before retrying. Results are paginated through `continuationToken`/`continuationUri` rather than returned all at once. No preview/beta flag or plan restriction is stated for this operation.
