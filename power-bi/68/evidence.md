---
plane: PowerBI
spotultra_id: "68"
operation_id: Apps_GetDashboard
capability: apps/installed-apps/get-dashboard
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 68 — Apps_GetDashboard

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "68"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns the specified dashboard from the specified app." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}"]["get"].description`)
`Dashboard` fields: `id` (uuid); `displayName`; `isReadOnly`; `appId` — returned only if the dashboard belongs to an app; `webUrl`; `embedUrl`. The documentation also lists `users` and `subscriptions` properties, noting these are "(Empty value)"/"(Empty Value)" and "will be removed from the payload response in an upcoming release." (`definitions["DashboardUserProperties"].properties.users.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-dashboard

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}`.
URI parameters: `appId` (path, required, string uuid) — the app ID; `dashboardId` (path, required, string uuid) — the dashboard ID.
Response 200: a single `Dashboard` object.
Sample response shows one dashboard with `appId`, `id`, `displayName`, `embedUrl`, and `isReadOnly` populated.
