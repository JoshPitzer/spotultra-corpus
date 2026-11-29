---
plane: Fabric
spotultra_id: "555"
operation_id: Items_ListPaginatedReports
capability: reports/paginated-reports/list
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 555 — Items_ListPaginatedReports

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "555"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/paginated-reports.json` (spec record)

"Returns a list of paginated reports from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].summary`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].description`)
Permissions: "The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].description`)
Microsoft Entra supported identities: both "User" and "Service principal and Managed identities" (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].description`) are listed as "Yes."
`workspaceId` (path, required, string uuid): "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].parameters[0].description`)
`recursive` (query, boolean): "Lists items in a folder and its nested folders, or just a folder only. True - All items in the folder and its nested folders are listed, False - Only items in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].parameters[1].description`)
`rootFolderId` (query, string uuid): "This parameter allows users to filter items based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].parameters[2].description`)
`continuationToken` (query, string): "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].parameters[3].description`)
Responses: 200 OK returns a `PaginatedReports` object; 429 Too Many Requests returns a `Retry-After` header "indicating, in seconds, how long the client must wait before sending additional requests" (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].responses["429"].description`); other status codes include the common error code "InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/paginatedReports"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/paginatedreport/items/list-paginated-reports

Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/paginatedReports`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
`PaginatedReports` fields: `value` (array of `PaginatedReport`), `continuationToken`, `continuationUri`.
`PaginatedReport` fields (via the shared item shape): `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
Sample request `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/paginatedReports` returns a 200 response with a `value` array of paginated report items.

## Upstream change

The spec copy was brought to `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
