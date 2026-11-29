---
plane: PowerBI
spotultra_id: "286"
operation_id: Reports_GetPages
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 286 — Reports_GetPages

## Commonly confused with

### PowerBI 214 — Reports_GetPagesInGroup

This is the identical page-listing capability, but scoped to a specific named workspace rather than the caller's own My Workspace — its path carries a `groupId` identifying that workspace.

Choose PowerBI 214 when: the report lives in a specific named workspace identified by its workspace (group) ID.
Choose this operation when: the report lives in the caller's own My Workspace.

### PowerBI 215 — Reports_GetPageInGroup

This operation retrieves one specific page, identified by its `pageName`, scoped to a named workspace rather than My Workspace.

Choose PowerBI 215 when: the caller wants one specific page from a report in a named workspace.
Choose this operation when: the caller wants the full list of pages for a report in their own My Workspace.

### PowerBI 287 — Reports_GetPage

This operation retrieves one specific page, identified by its `pageName`, rather than the full list of pages, still scoped to My Workspace.

Choose PowerBI 287 when: the caller already knows which page they want from a My Workspace report and needs just that page's details.
Choose this operation when: the caller wants the full list of pages in a report within My Workspace.
