---
plane: PowerBI
spotultra_id: "209"
operation_id: Reports_RebindReportInGroup
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 209 — Reports_RebindReportInGroup

## 1. Switching a report to a rebuilt dataset

A group workspace has a report that was built against an older dataset that has since been replaced by a rebuilt version with the same subject matter but a new ID. The report owner rebinds the report to the new dataset's ID so it stays live without recreating the report.

## 2. Replacing a live connection with a direct dataset binding

A report in a shared workspace currently uses a live connection to an Analysis Services model. The team wants it to use a Power BI dataset instead. Calling this operation with the new dataset's ID drops the live connection and gives the report a direct binding to that dataset.

## 3. Pointing a report at a dataset from a different workspace

A report in one group workspace needs to use a dataset that actually lives in a different workspace. The owner rebinds the report to that dataset's ID, and a shared dataset is created in the report's own workspace as a result.
