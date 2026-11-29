---
plane: Fabric
spotultra_id: "385"
operation_id: Items_ListKQLDashboards
capability: kql/kql-dashboard/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 385 — Items_ListKQLDashboards

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDashboards` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of KQL dashboards from a specified Fabric workspace. It enumerates the KQL dashboard items that exist in the workspace, optionally scoped to a folder and its nested folders, without retrieving the full definition content of any single dashboard.

By default the listing is recursive, covering the workspace's folders and their nested folders; it can be narrowed to a single root folder using the `rootFolderId` parameter, or restricted to non-recursive folder-only results using the `recursive` parameter. Because a workspace can contain many items, the operation supports pagination through a continuation token so the full set of dashboards can be retrieved across multiple requests.

## What it returns or changes

The response is a `KQLDashboards` object containing a `value` array of `KQLDashboard` entries. Each entry includes the dashboard's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page. The optional `rootFolderId` parameter changes which folder's contents are considered the root of the listing, and the optional `recursive` parameter changes whether nested folders are included.

## Who can call it and at what scope

Results are scoped to the workspace named in the request, not tenant-wide: the caller must hold a *viewer* workspace role on that workspace, and only sees the KQL dashboards within it. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The API supports pagination via a continuation token; no explicit page-size limit is stated. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error code `InvalidItemType` (invalid item type) can be returned. No preview or beta status is stated.
