---
plane: PowerBI
spotultra_id: "215"
operation_id: Reports_GetPageInGroup
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 215 — Reports_GetPageInGroup

## Use this when

- You already know a page's internal name and just need its display name or order, for a report in a named workspace.
- You want to confirm one specific page still exists in a workspace report before navigating to it.
- You need a single page's position within a workspace report without listing every page.
- You're verifying the display name shown for a known page of a report in a specific workspace.
- You want to check one page's details for a workspace report as part of a targeted, page-specific lookup.
