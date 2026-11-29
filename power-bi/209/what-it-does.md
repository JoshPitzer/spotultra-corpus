---
plane: PowerBI
spotultra_id: "209"
operation_id: Reports_RebindReportInGroup
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 209 — Reports_RebindReportInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes which dataset a report, identified by `reportId` in the group workspace identified by `groupId`, is associated with — pointing it at an entirely different dataset given by `datasetId` in the request body. This is a wholesale change of the report's underlying data model, not a change to the current dataset's connection details. If the target dataset lives in a different workspace than the report (or in My workspace), a shared dataset is created in the report's own workspace so the report can use it. If the report previously had a live connection to a dataset, rebinding replaces that with a direct binding to the target dataset instead. This operation does not support paginated reports.

## What it returns or changes

This is a write operation. It changes the report's dataset association in place — the report keeps its own identity and ID, but now points at the dataset named by `datasetId`. The request body is `RebindReportRequest`: `datasetId` (required). The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single report inside the specific group workspace named by `groupId`. The caller must have Write permission on the report and Build permission on the target dataset. This call can also be made by a service principal profile. The required scope is `Report.ReadWrite.All`.

## Limitations

Paginated reports are not supported.
