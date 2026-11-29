---
plane: PowerBI
spotultra_id: "286"
operation_id: Reports_GetPages
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 286 — Reports_GetPages

## Spec source

`tools/sources/authoring/reports/actions/report-pages.json` — the operation located by `"x-spotultra-spotultra-id": "286"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-pages.json` (spec record)

"Returns a list of pages within the specified report from **My workspace**." (`paths["/v1.0/myorg/reports/{reportId}/pages"]["get"].summary`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/reports/{reportId}/pages"]["get"].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/reports/{reportId}/pages"]["get"].parameters[0].description`)
`Page` fields: `name` ("The name of the report page" (`definitions["Page"].properties.name.description`)), `displayName` ("The display name of the report page" (`definitions["Page"].properties.displayName.description`)), `order` ("The order of the report page" (`definitions["Page"].properties.order.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-pages

Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/pages`.
Responses: 200 OK returns a `Pages` object.
The sample `GET /v1.0/myorg/reports/{reportId}/pages` returns a 200 response with a `value` array of page objects, each with `name` and `displayName` strings and an integer `order` (which the contract also accepts as a base-10 integer string).
