---
plane: Fabric
spotultra_id: "222"
operation_id: BackgroundJobs_ScheduleApplyChanges
capability: dataflows/dataflow-jobs/schedule-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 222 — BackgroundJobs_ScheduleApplyChanges

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "222"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-jobs.json` (spec record)

"Create a new apply changes schedule for a dataflow. A dataflow can create maximum 20 schedulers." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].description`)
Required Delegated Scopes: Dataflow.Execute.All and Dataflow.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].description`)
Responses: `201 Created` returns a DataflowSchedule and a `Location` header with the URL of the newly created schedule; `429 Too Many Requests` returns an ErrorResponse with a `Retry-After` header when the service rate limit is exceeded; other status codes return an ErrorResponse with common error codes InsufficientPrivileges ("The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].responses.default.description`)), ItemNotFound ("Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].responses.default.description`)), and ScheduleExceedsLimit ("The number of created schedules for the item exceeds the limit" (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/background-jobs/schedule-apply-changes

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules`.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `dataflowId` (path, required, uuid) — the item ID.
Request body: `configuration` (required) — a ScheduleConfig (CronScheduleConfig, DailyScheduleConfig, WeeklyScheduleConfig, or MonthlyScheduleConfig) containing the time/weekdays of the schedule; `enabled` (required, boolean) — whether the schedule is enabled; `executionData` (optional, object) — fixed static execution data defined by the specific item job type.
DataflowSchedule fields: `id` (uuid, the schedule ID), `enabled` (boolean), `createdDateTime` (UTC timestamp), `configuration` (the ScheduleConfig), `executionData` (object), `owner` (the Principal — User, Service Principal, Service Principal Profile, Group, or Entire Tenant — that created or last modified the schedule).

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+owner.groupDetails.groupType]`
- `response.variants[201].members[+owner.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+owner.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+owner.userDetails.userPrincipalName]`
- `response.variants[201].discriminators[+owner.type]`
