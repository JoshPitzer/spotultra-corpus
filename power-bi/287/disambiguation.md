---
plane: PowerBI
spotultra_id: "287"
operation_id: Reports_GetPage
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 287 — Reports_GetPage

## Commonly confused with

### PowerBI 214 — Reports_GetPagesInGroup

This operation lists all pages in a report, scoped to a named workspace rather than My Workspace.

Choose PowerBI 214 when: the caller wants the full list of pages for a report in a named workspace.
Choose this operation when: the caller wants one specific page from a report in their own My Workspace.

### PowerBI 215 — Reports_GetPageInGroup

This is the identical single-page-retrieval capability, but scoped to a specific named workspace rather than My Workspace — its path carries a `groupId` identifying that workspace.

Choose PowerBI 215 when: the page belongs to a report in a specific named workspace identified by its workspace (group) ID.
Choose this operation when: the page belongs to a report in the caller's own My Workspace.

### PowerBI 286 — Reports_GetPages

This operation lists all pages in a report, rather than retrieving one specific page, still scoped to My Workspace — its path carries no `pageName`.

Choose PowerBI 286 when: the caller wants the full list of pages in a report within My Workspace.
Choose this operation when: the caller already knows which page they want and needs just that page's details.
