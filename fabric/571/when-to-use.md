---
plane: Fabric
spotultra_id: "571"
operation_id: Items_UpdateReport
capability: reports/reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 571 — Items_UpdateReport

## Use this when

- You need to rename an existing report by changing its display name.
- You want to update a report's description without touching anything else about it.
- You're standardizing naming conventions across reports in a workspace and need to update names in place.
- You have read-and-write permissions on a specific report and only need to change its basic metadata, not its content.
- You want the update to leave the report's underlying definition completely untouched.
