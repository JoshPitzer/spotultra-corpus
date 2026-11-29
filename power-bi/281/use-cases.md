---
plane: PowerBI
spotultra_id: "281"
operation_id: Reports_RebindReport
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 281 — Reports_RebindReport

## 1. Switching a personal report to a rebuilt dataset

An analyst's My-workspace report was built against an older dataset that has since been replaced by a rebuilt version with a new ID. They rebind the report to the new dataset's ID so it stays live without recreating the report.

## 2. Replacing a live connection with a direct dataset binding

A personal report currently uses a live connection to an Analysis Services model. The analyst wants it to use a Power BI dataset instead. Calling this operation with the new dataset's ID drops the live connection and gives the report a direct binding to that dataset.

## 3. Pointing a personal report at a dataset from a different workspace

An analyst's My-workspace report needs to use a dataset that lives in a different workspace. They rebind the report to that dataset's ID, and a shared dataset is created in My workspace as a result.
