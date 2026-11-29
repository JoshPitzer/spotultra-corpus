---
plane: PowerBI
spotultra_id: "82"
operation_id: Dashboards_GetDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 82 — Dashboards_GetDashboards

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "82"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Returns a list of dashboards from **My workspace**. (`paths["/v1.0/myorg/dashboards"]["get"].summary`)
This API also returns shared dashboards and dashboards from shared apps. Dashboards that reside in shared workspaces can be accessed using the Get Dashboards In Group API. (`paths["/v1.0/myorg/dashboards"]["get"].description`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All. (`paths["/v1.0/myorg/dashboards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-dashboards

Interface: `GET https://api.powerbi.com/v1.0/myorg/dashboards`.
Response: `200 OK` with a `Dashboards` object — an OData response wrapper with a `value` array of `Dashboard` objects.
Each `Dashboard` in the response may include `id`, `displayName`, `embedUrl`, `webUrl`, `isReadOnly`, and `appId` (returned only if the dashboard belongs to an app); the exact subset returned depends on the API called, caller permissions, and data availability.
Sample response returns a `value` array of `Dashboard` objects carrying `id` (string, uuid, always present), `displayName` and `embedUrl` (strings), and `isReadOnly` (boolean).
