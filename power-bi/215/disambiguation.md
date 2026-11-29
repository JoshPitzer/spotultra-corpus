---
plane: PowerBI
spotultra_id: "215"
operation_id: Reports_GetPageInGroup
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 215 — Reports_GetPageInGroup

## Commonly confused with

### PowerBI 214 — Reports_GetPagesInGroup

This operation lists all pages in a report within a named workspace, rather than retrieving one specific page — its path carries no `pageName`.

Choose PowerBI 214 when: the caller wants the full list of pages in a report within a named workspace.
Choose this operation when: the caller already knows which page they want and needs just that page's details.

### PowerBI 286 — Reports_GetPages

This operation lists all pages in a report, scoped to the caller's own My Workspace rather than a named workspace.

Choose PowerBI 286 when: the caller wants the full list of pages for a report in their own My Workspace.
Choose this operation when: the caller wants one specific page from a report in a named workspace.

### PowerBI 287 — Reports_GetPage

This is the identical single-page-retrieval capability, but scoped to the caller's own My Workspace rather than a specific named workspace — its path carries no `groupId`.

Choose PowerBI 287 when: the page belongs to a report in the caller's own My Workspace.
Choose this operation when: the page belongs to a report in a specific named workspace identified by its workspace (group) ID.
