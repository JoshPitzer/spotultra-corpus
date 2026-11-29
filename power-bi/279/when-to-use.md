---
plane: PowerBI
spotultra_id: "279"
operation_id: Reports_ExportReport
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 279 — Reports_ExportReport

## Use this when

- You need a copy of a report's actual .pbix (or .rdl, for a paginated report) file from your own My workspace, not a rendered PDF or image.
- You want to download a personal report from My workspace into Power BI Desktop for offline editing.
- You're archiving or backing up the definition file of a report that lives in your own My workspace, as-is, in one call.
- You're hitting timeout errors exporting a .pbix from My workspace and need to apply the documented `preferClientRouting=true` workaround.
- You want the report's own file returned directly in a single request, without starting and polling a job.
