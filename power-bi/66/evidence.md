---
plane: PowerBI
spotultra_id: "66"
operation_id: Apps_GetApp
capability: apps/installed-apps/get-app
method: GET
path: /v1.0/myorg/apps/{appId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 66 — Apps_GetApp

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "66"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns the specified installed app." (`paths["/v1.0/myorg/apps/{appId}"]["get"].summary`)
Required Scope: App.Read.All (`paths["/v1.0/myorg/apps/{appId}"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-app

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}`.
URI parameter: `appId` (path, required, string uuid) — the app ID.
Response 200: a single `App` object.
`App` fields: `id` (string, uuid) — the app ID; `name` (string) — the app name; `description` (string) — the app description; `publishedBy` (string) — the app publisher; `lastUpdate` (string, date-time) — the date and time the app was last updated.
Sample response returns one app object with `id`, `description`, `name`, `publishedBy`, and `lastUpdate` populated.
