---
plane: PowerBI
spotultra_id: "281"
operation_id: Reports_RebindReport
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: what-it-does
note: Do not use it for a paginated report: its twin power-bi/209 refuses one. Change the data source in the RDL instead (fabric/679).
---

# PowerBI 281 — Reports_RebindReport

## Operation

POST `/v1.0/myorg/reports/{reportId}/Rebind` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes which dataset a report in the caller's own My workspace, identified only by `reportId`, is associated with — pointing it at an entirely different dataset given by `datasetId` in the request body. This is a wholesale change of the report's underlying data model, not a change to the current dataset's connection details. If the target dataset lives in a different workspace than the report, a shared dataset is created in My workspace so the report can use it. If the report previously had a live connection to a dataset, rebinding replaces that with a direct binding to the target dataset instead.

## What it returns or changes

This is a write operation. It changes the report's dataset association in place — the report keeps its own identity and ID, but now points at the dataset named by `datasetId`. The request body is `RebindReportRequest`: `datasetId` (required). The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single report in the caller's own My workspace. The caller must have Write permission on the report and Build permission on the target dataset. The documentation does not state service principal profile support for this My-workspace variant. The required scope is `Report.ReadWrite.All`.

## Limitations

Microsoft states none for this operation. For PowerBI 209, the same change in a named workspace, it states that paginated reports are not supported.
