---
plane: PowerBI
spotultra_id: "286"
operation_id: Reports_GetPages
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 286 — Reports_GetPages

## Use this when

- You need to see every page a report in your own My Workspace contains.
- You want each page's display name and its order within a report you own in My Workspace.
- You're building navigation for a report you're developing in My Workspace and need the full page list ahead of time.
- You need a page's internal name to reference it in another API call, for a report sitting in My Workspace.
- You want to confirm how many pages a report in My Workspace has before automating something against it.
