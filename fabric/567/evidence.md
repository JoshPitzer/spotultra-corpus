---
plane: Fabric
spotultra_id: "567"
operation_id: Items_ListReports
capability: reports/reports/list
method: GET
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 567 — Items_ListReports

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "567"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/reports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/list-reports

Returns a list of reports from the specified workspace. This API supports pagination.
Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
URI parameters: `workspaceId` (path, required, uuid); `recursive` (query, boolean, default true) — lists items in a folder and its nested folders when true, or just the folder when false; `rootFolderId` (query, uuid) — filters items to a specific root folder, defaulting to the workspace itself; `continuationToken` (query, string) — retrieves the next page of results.
Response: 200 OK returns a `Reports` object (a `value` array of `Report` items plus `continuationToken`/`continuationUri` for pagination). 429 Too Many Requests returns a `Retry-After` header. Other error codes include `InvalidItemType`.
Each returned report includes fields such as `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`.

## Upstream change

The spec copy was brought to `report/swagger.json` paths["/workspaces/{workspaceId}/reports"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
