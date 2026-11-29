---
plane: PowerBI
spotultra_id: "67"
operation_id: Apps_GetDashboards
capability: apps/installed-apps/list-dashboards
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 67 — Apps_GetDashboards

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "67"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns a list of dashboards from the specified app." (`paths["/v1.0/myorg/apps/{appId}/dashboards"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All (`paths["/v1.0/myorg/apps/{appId}/dashboards"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/dashboards"]["get"].description`)
`Dashboard` fields (base set returned across dashboard APIs): `id` (uuid) — the dashboard ID; `displayName`; `isReadOnly`; `appId` — returned only if the dashboard belongs to an app; `webUrl`; `embedUrl`. The documentation also lists `users` and `subscriptions` properties, noting these are "(Empty value)"/"(Empty Value)" and "will be removed from the payload response in an upcoming release." (`definitions["DashboardUserProperties"].properties.users.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-dashboards

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/dashboards`.
URI parameter: `appId` (path, required, string uuid) — the app ID.
Response 200: `Dashboards`, an OData wrapper whose `value` array holds `Dashboard` objects.
The 200 response's `value` array holds `Dashboard` objects with `id` (string, uuid, always present) and optional `appId`, `displayName` and `embedUrl` (strings) and `isReadOnly` (boolean).
