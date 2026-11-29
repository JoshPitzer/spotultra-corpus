---
plane: PowerBI
spotultra_id: "279"
operation_id: Reports_ExportReport
capability: reports/report-export/export
method: GET
path: /v1.0/myorg/reports/{reportId}/Export
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 279 — Reports_ExportReport

## 1. Pulling a personal report down into Power BI Desktop

A user wants to open a report they published to My workspace back in Power BI Desktop, to make further edits offline. This operation downloads the report's .pbix file directly in a single call.

## 2. Archiving a personal report's definition file

Before making a risky change to a report in My workspace, its owner wants a point-in-time backup of the .pbix file. This operation retrieves the exact .pbix file as it currently exists in My workspace.

## 3. Retrieving a paginated report's .rdl definition

An owner of a paginated report in My workspace needs the report's .rdl file itself, for example to move it or inspect it outside the service. This operation returns that .rdl file directly, without starting a job.
