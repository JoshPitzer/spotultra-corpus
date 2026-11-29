---
plane: PowerBI
spotultra_id: "85"
operation_id: Dashboards_GetDashboard
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 85 — Dashboards_GetDashboard

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "85"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Returns the specified dashboard from **My workspace**. (`paths["/v1.0/myorg/dashboards/{dashboardId}"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All. (`paths["/v1.0/myorg/dashboards/{dashboardId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-dashboard

Interface: `GET https://api.powerbi.com/v1.0/myorg/dashboards/{dashboardId}`.
URI parameter: `dashboardId` (path, required, string uuid) — the dashboard ID.
Response: `200 OK` with a `Dashboard` object carrying `id` (string, uuid, always present) and optional `displayName` and `embedUrl` (strings) and `isReadOnly` (boolean).
The `Dashboard` object may include `id`, `displayName`, `webUrl`, `embedUrl`, `isReadOnly`, and `appId` (only if the dashboard belongs to an app); the exact subset depends on the API called, caller permissions, and data availability.
