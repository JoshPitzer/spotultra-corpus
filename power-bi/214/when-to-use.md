---
plane: PowerBI
spotultra_id: "214"
operation_id: Reports_GetPagesInGroup
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 214 — Reports_GetPagesInGroup

## Use this when

- You need to see every page a report in a specific workspace contains.
- You want each page's display name and its order within a report in a named workspace.
- You're building navigation for an embedded report and need the full page list for a workspace report ahead of time.
- You need a page's internal name to reference it in another API call for a report in a named workspace.
- You want to confirm how many pages a report in a specific workspace has before automating something against it.
