---
plane: PowerBI
spotultra_id: "215"
operation_id: Reports_GetPageInGroup
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 215 — Reports_GetPageInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-pages.json` — the operation located by `"x-spotultra-spotultra-id": "215"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-pages.json` (spec record)

"Returns the specified page within the specified report from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].description`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].parameters[0].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].parameters[1].description`)
`pageName` (path, required, string): "The page name." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}"]["get"].parameters[2].description`)
`Page` fields: `name` ("The name of the report page" (`definitions["Page"].properties.name.description`)), `displayName` ("The display name of the report page" (`definitions["Page"].properties.displayName.description`)), `order` ("The order of the report page" (`definitions["Page"].properties.order.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-page-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}`.
Responses: 200 OK returns a `Page` object.
Sample request: `GET .../groups/{groupId}/reports/{reportId}/pages/{pageName}` returns a 200 response with one page object carrying a `displayName` string, a `name` string and an int32 `order`, all optional in the contract.
