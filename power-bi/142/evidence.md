---
plane: PowerBI
spotultra_id: "142"
operation_id: Dashboards_DeleteDashboardInGroup
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 142 — Dashboards_DeleteDashboardInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "142"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Deletes the specified dashboard from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}"]["delete"].summary`)
Required Scope: Dashboard.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/delete-dashboard-in-group

Permissions: this API call can be called by a service principal profile. See Service principal profiles in Power BI Embedded.
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}`.
URI parameters: `dashboardId` (path, required, string uuid) — the dashboard ID; `groupId` (path, required, string uuid) — the workspace ID.
Response: `200 OK` with no body.
