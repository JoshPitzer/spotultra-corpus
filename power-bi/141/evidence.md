---
plane: PowerBI
spotultra_id: "141"
operation_id: Dashboards_AddDashboardInGroup
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 141 — Dashboards_AddDashboardInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "141"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Creates a new empty dashboard in the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dashboards"]["post"].summary`)
Required Scope: Content.Create. (`paths["/v1.0/myorg/groups/{groupId}/dashboards"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/add-dashboard-in-group

Permissions: this API call can be called by a service principal profile. See Service principal profiles in Power BI Embedded.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Request body: an `AddDashboardRequest` object with a required `name` field — the name of the new dashboard.
Sample request body: an object holding only the required string member `name`.
Response: `200 OK` with the created `Dashboard` object; the sample response's `embedUrl` includes the `groupId` as a query parameter, confirming the dashboard was created in that workspace.
