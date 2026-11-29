---
plane: PowerBI
spotultra_id: "215"
operation_id: Reports_GetPageInGroup
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 215 — Reports_GetPageInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the details of one specific page within one specific report, identified by workspace ID, report ID, and page name, in a named Power BI workspace (a "group"). Given those three identifiers, it returns that single page's own properties, rather than the full list of pages in the report.

The response describes the page's internal name, its display name as shown to viewers, and its position among the report's pages.

## What it returns or changes

On success, it returns a `Page` object with `name` (the page's internal name), `displayName` (the name shown to viewers), and `order` (the page's position within the report). This is a read: nothing about the report or its pages changes as a result of calling it. There are no optional request parameters beyond the required workspace ID, report ID, and page name in the path.

## Who can call it and at what scope

Results are scoped to the single named page within the single report identified in the request, within the named workspace — this operation does not return information about any other page, report, or workspace. It can be called by a user or, per the documentation, by a service principal profile in Power BI Embedded. It requires the `Report.ReadWrite.All` or `Report.Read.All` scope.

## Limitations

None stated.
