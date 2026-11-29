---
plane: Fabric
spotultra_id: "385"
operation_id: Items_ListKQLDashboards
capability: kql/kql-dashboard/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 385 — Items_ListKQLDashboards

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "385"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["get"].description`)
URI parameter `recursive` (boolean, optional): "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["get"].parameters[1].description`)
URI parameter `rootFolderId` (string uuid, optional): "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["get"].parameters[2].description`)
URI parameter `continuationToken` (string, optional): "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/list-kql-dashboards

Returns a list of KQL dashboards from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
Response `KQLDashboards` object contains `value` (array of `KQLDashboard`), `continuationToken`, and `continuationUri` (the token and URI for fetching the next batch of results; both are dropped from the response once no records remain).
`KQLDashboard` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
