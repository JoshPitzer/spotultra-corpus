---
plane: PowerBI
spotultra_id: "140"
operation_id: Dashboards_GetDashboardsInGroup
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 140 — Dashboards_GetDashboardsInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "140"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboards.json` (spec record)

Returns a list of dashboards from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dashboards"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dashboards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-dashboards-in-group

Permissions: this API call can be called by a service principal profile. See Service principal profiles in Power BI Embedded.
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Response: `200 OK` with a `Dashboards` object — an OData response wrapper with a `value` array of `Dashboard` objects, each of which may include `id`, `displayName`, `embedUrl`, `webUrl`, `isReadOnly`, and `appId`.
Sample response embed URL includes the `groupId` as a query parameter, confirming the returned dashboards belong to the specified workspace.
