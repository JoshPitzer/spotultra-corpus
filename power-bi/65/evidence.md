---
plane: PowerBI
spotultra_id: "65"
operation_id: Apps_GetApps
capability: apps/installed-apps/list-apps
method: GET
path: /v1.0/myorg/apps
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 65 — Apps_GetApps

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "65"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns a list of installed apps." (`paths["/v1.0/myorg/apps"]["get"].summary`)
Required Scope: App.Read.All (`paths["/v1.0/myorg/apps"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-apps

Request: `GET https://api.powerbi.com/v1.0/myorg/apps` — no parameters.
Response 200: `Apps`, an OData wrapper whose `value` array holds `App` objects.
`App` fields: `id` (string, uuid) — the app ID; `name` (string) — the app name; `description` (string) — the app description; `publishedBy` (string) — the app publisher; `lastUpdate` (string, date-time) — the date and time the app was last updated.
Sample response shows `App` entries in `value`, each with `id`, `description`, `name`, `publishedBy`, and `lastUpdate` populated.
