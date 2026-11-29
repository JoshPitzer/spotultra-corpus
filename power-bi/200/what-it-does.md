---
plane: PowerBI
spotultra_id: "200"
operation_id: Reports_DeleteReportInGroup
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 200 — Reports_DeleteReportInGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/reports/{reportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deletes one specific report, identified by both its group (workspace) ID and its own report ID, using the classic Power BI REST API. The caller addresses the report by supplying `groupId` (the workspace ID) and `reportId` in the path. Unlike Fabric's delete-report operation, this API exposes no `hardDelete` parameter or soft-delete option — it is a single, unconditional delete action against the named group.

## What it returns or changes

This is a write operation. On success it changes tenant state by removing the specified report from the named group. The response on success is 200 OK with no body.

## Who can call it and at what scope

The effect is scoped to the single report identified by `reportId` within the group identified by `groupId`; no other reports or groups are affected. This API call can be made by a service principal profile. The required scope is `Report.ReadWrite.All`.

## Limitations

None stated. There is no documented rate limit, and no soft-delete/hard-delete choice — deletion is unconditional and, per the documentation, is not qualified with any recovery option.
