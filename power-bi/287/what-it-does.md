---
plane: PowerBI
spotultra_id: "287"
operation_id: Reports_GetPage
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 287 — Reports_GetPage

## Operation

GET `/v1.0/myorg/reports/{reportId}/pages/{pageName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the details of one specific page within one specific report, identified by report ID and page name, in the caller's own My Workspace. Given those two identifiers, it returns that single page's own properties, rather than the full list of pages in the report.

The response describes the page's internal name, its display name as shown to viewers, and its position among the report's pages.

## What it returns or changes

On success, it returns a `Page` object with `name` (the page's internal name), `displayName` (the name shown to viewers), and `order` (the page's position within the report). This is a read: nothing about the report or its pages changes as a result of calling it. There are no optional request parameters beyond the required report ID and page name in the path.

## Who can call it and at what scope

Results are scoped to the single named page within the single report identified in the request, within the caller's own My Workspace — this operation does not return information about any other page or report, or about any report in a named workspace. It requires the `Report.ReadWrite.All` or `Report.Read.All` scope.

## Limitations

None stated.
