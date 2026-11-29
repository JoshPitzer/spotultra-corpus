---
plane: PowerBI
spotultra_id: "214"
operation_id: Reports_GetPagesInGroup
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 214 — Reports_GetPagesInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-pages.json` — the operation located by `"x-spotultra-spotultra-id": "214"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-pages.json` (spec record)

"Returns a list of pages within the specified report from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages"]["get"].description`)
Required Scope: "Report.ReadWrite.All or Report.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages"]["get"].parameters[0].description`)
`reportId` (path, required, string uuid): "The report ID." (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages"]["get"].parameters[1].description`)
`Page` fields: `name` ("The name of the report page" (`definitions["Page"].properties.name.description`)), `displayName` ("The display name of the report page" (`definitions["Page"].properties.displayName.description`)), `order` ("The order of the report page" (`definitions["Page"].properties.order.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-pages-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages`.
Responses: 200 OK returns a `Pages` object.
Sample request: `GET .../groups/{groupId}/reports/{reportId}/pages` returns a 200 response with a `value` array of page objects, each carrying a `name` string, a `displayName` string and an int32 `order`, all optional in the contract.
