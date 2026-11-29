---
plane: PowerBI
spotultra_id: "214"
operation_id: Reports_GetPagesInGroup
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 214 — Reports_GetPagesInGroup

## Commonly confused with

### PowerBI 215 — Reports_GetPageInGroup

This operation retrieves one specific page, identified by its `pageName`, rather than the full list of pages, still within a named workspace.

Choose PowerBI 215 when: the caller already knows which page they want and needs just that page's details.
Choose this operation when: the caller wants the full list of pages in a report within a named workspace.

### PowerBI 286 — Reports_GetPages

This is the identical page-listing capability, but scoped to the caller's own My Workspace rather than a specific named workspace — its path carries no `groupId`.

Choose PowerBI 286 when: the report lives in the caller's own My Workspace, not a named workspace.
Choose this operation when: the report lives in a specific named workspace identified by its workspace (group) ID.

### PowerBI 287 — Reports_GetPage

This operation retrieves one specific page, identified by its `pageName`, scoped to My Workspace rather than a named workspace.

Choose PowerBI 287 when: the caller wants one specific page from a report in their own My Workspace.
Choose this operation when: the caller wants the full list of pages in a report within a named workspace.
