---
plane: PowerBI
spotultra_id: "214"
operation_id: Reports_GetPagesInGroup
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 214 — Reports_GetPagesInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/reports/{reportId}/pages` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of pages within one specific report, identified by workspace and report ID, in a named Power BI workspace (a "group"). Given a workspace ID and a report ID, it enumerates every page the report contains, rather than returning the content of any single page or the report's own properties.

Each entry describes one page: its internal name, its display name as shown to viewers, and its position among the report's pages.

## What it returns or changes

On success, it returns a `Pages` object whose `value` array holds one entry per page, each with `name` (the page's internal name), `displayName` (the name shown to viewers), and `order` (the page's position within the report). This is a read: nothing about the report or its pages changes as a result of calling it. There are no optional request parameters beyond the required workspace and report IDs in the path.

## Who can call it and at what scope

Results are scoped to the single report identified in the request, within the named workspace — this operation does not return pages for any other report or workspace. It can be called by a user or, per the documentation, by a service principal profile in Power BI Embedded. It requires the `Report.ReadWrite.All` or `Report.Read.All` scope.

## Limitations

None stated.
