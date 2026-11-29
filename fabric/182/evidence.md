---
plane: Fabric
spotultra_id: "182"
operation_id: Items_ListDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1/workspaces/{workspaceId}/dashboards
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 182 — Items_ListDashboards

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "182"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/dashboards"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dashboards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dashboard/items/list-dashboards

Returns a list of dashboards from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dashboards`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
URI parameters: `workspaceId` (path, required, string uuid) identifies the workspace; `continuationToken` (query, optional, string) fetches the following page of results; `recursive` (query, optional, boolean, default true) includes items from nested folders when true and only the folder's own items when false; `rootFolderId` (query, optional, string uuid) restricts the listing to one root folder, with the workspace serving as the root when it is not given.
Responses: `200 OK` returns a `Dashboards` object; `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header when the service rate limit is exceeded; other status codes return an `ErrorResponse`, with the documented common error code `InvalidItemType`.
The `Dashboards` object includes `continuationToken`, `continuationUri` (both removed from the response once there are no more records), and `value` — an array of `Dashboard` objects.
Each `Dashboard` may include `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.

## Upstream change

The spec copy was brought to `dashboard/swagger.json` paths["/workspaces/{workspaceId}/dashboards"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
