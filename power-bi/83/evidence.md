---
plane: PowerBI
spotultra_id: "83"
operation_id: Dashboards_AddDashboard
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 83 — Dashboards_AddDashboard

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "83"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Creates a new empty dashboard in **My workspace**. (`paths["/v1.0/myorg/dashboards"]["post"].summary`)
Required Scope: Content.Create. (`paths["/v1.0/myorg/dashboards"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/add-dashboard

Interface: `POST https://api.powerbi.com/v1.0/myorg/dashboards`.
Request body: an `AddDashboardRequest` object with a required `name` field — the name of the new dashboard.
Sample request body: a JSON object holding only the required `name` (string) member; the contract allows no other properties.
Response: `200 OK` with the created `Dashboard` object, carrying `id` (string, uuid, always present) and optional `displayName` and `embedUrl` (strings) and `isReadOnly` (boolean).
The created dashboard is empty — it holds no tiles until content is added to it separately.
