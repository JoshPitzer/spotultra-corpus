---
plane: PowerBI
spotultra_id: "206"
operation_id: Reports_ExportReportInGroup
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 206 — Reports_ExportReportInGroup

## Use this when

- You need a copy of a report's actual .pbix (or .rdl, for a paginated report) file from a specific team or shared workspace, not a rendered PDF or image.
- You want to download a report from a named workspace into Power BI Desktop for offline editing, and need the file with its semantic model included, using `downloadType=IncludeModel`.
- You want the downloaded .pbix to keep a live connection to its semantic model instead of embedding a copy of it, using `downloadType=LiveConnect`.
- You're archiving or backing up the definition file of a report that lives in a specific workspace, as-is, in one call.
- You're hitting timeout errors exporting a .pbix from a workspace and need to apply the documented `preferClientRouting=true` workaround.
