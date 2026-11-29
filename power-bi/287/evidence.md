---
plane: PowerBI
spotultra_id: "287"
operation_id: Reports_GetPage
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 287 — Reports_GetPage

## Spec source

`tools/sources/authoring/reports/actions/report-pages.json` — the operation located by `"x-spotultra-spotultra-id": "287"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-pages.json` (spec record)

"Returns the specified page within the specified report from **My workspace**." (`paths["/v1.0/myorg/reports/{reportId}/pages/{pageName}"]["get"].summary`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/reports/{reportId}/pages/{pageName}"]["get"].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/reports/{reportId}/pages/{pageName}"]["get"].parameters[0].description`)
`pageName` (path, required, string): "The page name." (`paths["/v1.0/myorg/reports/{reportId}/pages/{pageName}"]["get"].parameters[1].description`)
`Page` fields: `name` ("The name of the report page" (`definitions["Page"].properties.name.description`)), `displayName` ("The display name of the report page" (`definitions["Page"].properties.displayName.description`)), `order` ("The order of the report page" (`definitions["Page"].properties.order.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-page

Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}/pages/{pageName}`.
Responses: 200 OK returns a `Page` object.
The sample `GET /v1.0/myorg/reports/{reportId}/pages/{pageName}` returns a 200 response with a single page object holding `displayName` and `name` strings and an integer `order` (which the contract also accepts as a base-10 integer string).
