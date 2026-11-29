---
plane: PowerBI
spotultra_id: "143"
operation_id: Dashboards_GetDashboardInGroup
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 143 — Dashboards_GetDashboardInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "143"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Returns the specified dashboard from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-dashboard-in-group

Permissions: this API call can be called by a service principal profile. See Service principal profiles in Power BI Embedded.
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}`.
URI parameters: `dashboardId` (path, required, string uuid) — the dashboard ID; `groupId` (path, required, string uuid) — the workspace ID.
Response: `200 OK` with a `Dashboard` object; the sample response's `embedUrl` includes the `groupId` as a query parameter, confirming the dashboard belongs to that workspace.
