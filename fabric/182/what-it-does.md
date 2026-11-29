---
plane: Fabric
spotultra_id: "182"
operation_id: Items_ListDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1/workspaces/{workspaceId}/dashboards
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 182 — Items_ListDashboards

## Operation

GET `/v1/workspaces/{workspaceId}/dashboards` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of dashboards that live in a specific Fabric workspace, identified by its `workspaceId`. It is the Fabric-item-API equivalent of listing dashboards: dashboards are modeled as Fabric items, and this call returns them filtered to the `Dashboard` item type.

By default it lists dashboards throughout the workspace's folder structure, including nested folders, but the `recursive` parameter can narrow this to a single folder, and `rootFolderId` can scope the listing to a specific folder rather than the workspace root. Because results can span many dashboards, the API supports pagination through `continuationToken`.

## What it returns or changes

This is a read-only operation; it changes nothing. Inputs are the `workspaceId` path parameter plus optional `recursive`, `rootFolderId`, and `continuationToken` query parameters. The response is a `Dashboards` object with a `value` array of `Dashboard` items, each of which may include `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also carries a `continuationToken` and `continuationUri` for fetching the next page; these are omitted once there are no more records.

## Who can call it and at what scope

Results are scoped to the specific workspace identified by `workspaceId`, not tenant-wide. The caller must hold at least a *viewer* workspace role in that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Among Microsoft Entra identities, this API supports the user identity; service principals and managed identities are not supported.

## Limitations

The service enforces a rate limit; when exceeded, the API returns `429 Too Many Requests` with a `Retry-After` header indicating how long to wait before retrying. A documented common error code is `InvalidItemType`. Service principal and managed identity callers are not supported.
