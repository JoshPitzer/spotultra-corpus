---
plane: PowerBI
spotultra_id: "206"
operation_id: Reports_ExportReportInGroup
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 206 — Reports_ExportReportInGroup

## 1. Pulling a team report down into Power BI Desktop

A workspace member wants to open a colleague's published report locally in Power BI Desktop to inspect or edit it offline. This operation downloads the report's .pbix file directly from the workspace, with `downloadType=IncludeModel` so the semantic model comes bundled with it.

## 2. Archiving a workspace report's definition file

An administrator of a shared workspace wants a point-in-time copy of a report's .pbix file for backup before a risky change. This operation retrieves the exact .pbix file as it currently exists in that workspace, in a single call.

## 3. Exporting a live-connected .pbix without duplicating the model

A workspace report is meant to stay connected to its existing semantic model rather than carrying its own copy. Using `downloadType=LiveConnect`, this operation exports the report's .pbix file configured to keep that live connection instead of embedding the model.
