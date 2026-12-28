---
plane: PowerBI
spotultra_id: "202"
operation_id: Reports_CloneReportInGroup
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 202 — Reports_CloneReportInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a new copy of a report that lives in a specific named group workspace, identified by `groupId`. The source report is identified by `reportId`; the new copy is given the name supplied in the request body and, by default, lands in the same workspace as the source and stays bound to the same dataset. A paginated report is copied too, with its RDL and its data source. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Two optional parameters change where the clone lands and what it's bound to: `targetWorkspaceId` places the clone in a different workspace (an empty GUID means My workspace instead of a named group), and `targetModelId` binds the clone to a different dataset instead of the source report's dataset. If the source report's dataset ends up spanning two different workspaces relative to the clone, or resides in My workspace, a shared dataset is created in the clone's workspace. A cloned report that had a live connection loses that connection and instead gets a direct binding to the target dataset.

## What it returns or changes

This is a write operation: it creates a brand-new report object as a copy of the source, leaving the source report untouched. The response is `200 OK` with a `Report` object describing the newly created clone (fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`). The request body is `CloneReportRequest`: `name` (required), `targetModelId` (optional), `targetWorkspaceId` (optional).

## Who can call it and at what scope

The effect is scoped to a report inside the specific group workspace named by `groupId`. The caller must have Write permission on the source report, and Build permission on the target dataset if `targetModelId` is supplied. This call can also be made by a service principal profile. The required scope is `Content.Create`.

## Limitations

None stated beyond the permission requirements above.
