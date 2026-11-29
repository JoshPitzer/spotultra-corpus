---
plane: PowerBI
spotultra_id: "84"
operation_id: Dashboards_DeleteDashboard
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 84 — Dashboards_DeleteDashboard

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "84"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Deletes the specified dashboard from **My workspace**. (`paths["/v1.0/myorg/dashboards/{dashboardId}"]["delete"].summary`)
Required Scope: Dashboard.ReadWrite.All. (`paths["/v1.0/myorg/dashboards/{dashboardId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/delete-dashboard

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/dashboards/{dashboardId}`.
URI parameter: `dashboardId` (path, required, string uuid) — the dashboard ID.
Response: `200 OK` with no body.
