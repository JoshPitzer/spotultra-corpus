---
plane: Fabric
spotultra_id: "548"
operation_id: Items_ListOrgApps
capability: apps/org-apps/list
method: GET
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 548 — Items_ListOrgApps

## Operation

GET `/v1/workspaces/{workspaceId}/orgApps` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the OrgApp items that exist in a given workspace. An OrgApp is a Fabric item type used to package and distribute an application definition (built from a set of definition parts) inside a workspace. Given a workspace ID, the call returns every OrgApp found in that workspace, optionally narrowed to a specific folder.

By default the listing is recursive: it returns OrgApps in the workspace's folder structure and in every nested folder beneath it. A caller can instead pass `recursive=false` to list only the items directly inside the target folder, or pass `rootFolderId` to scope the listing to a specific folder rather than the workspace root. The results are pageable, so a large workspace can return the OrgApp list across multiple pages rather than as a single response.

## What it returns or changes

The response is an `OrgApps` object whose `value` array holds one entry per OrgApp. Each entry includes the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `defaultIdentity`, any applied `sensitivityLabel` and `tags`, and OrgApp-specific `properties` — notably `oneLakeRootPath`, the OneLake path to the OrgApp's root directory. When more results remain, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page; a caller passes the `continuationToken` back in on the next request to keep paging.

This is a read-only call — it changes nothing in the tenant. The only meaningful inputs beyond the workspace ID are the optional `recursive` and `rootFolderId` filters, which change which OrgApps are included in the result, and `continuationToken`, which advances a listing already in progress.

## Who can call it and at what scope

Results are scoped to a single workspace: the caller sees only the OrgApps in the workspace named by `workspaceId`, not OrgApps across the tenant. The caller must hold at least a *viewer* role on that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

Results are paginated; use `continuationToken` (and the returned `continuationUri`) to retrieve additional pages when present. If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header stating how long to wait before retrying. No other rate limit, preview flag, or plan restriction is stated in the spec or documentation.
