---
plane: Fabric
spotultra_id: "211"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/pipeline-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 211 — BackgroundJobs_GetExecuteSchedule

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "211"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/pipeline-schedules.json` (spec record)

"Returns the specified execute schedule for a data pipeline." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["get"].summary`)
Required Delegated Scopes: DataPipeline.Read.All or DataPipeline.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["get"].description`)
Responses: 429 Too Many Requests returns a `Retry-After` header; other status codes return common error codes InsufficientPrivileges ("The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["get"].responses.default.description`)) and ItemNotFound ("Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["get"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/get-execute-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}`.
URI parameters: `dataPipelineId` (path, required, uuid) — the data pipeline ID; `scheduleId` (path, required, uuid) — the data pipeline schedule ID; `workspaceId` (path, required, uuid) — the workspace ID.
Response 200 returns a `DataPipelineExecuteSchedule` object with fields `id` (schedule ID), `enabled` (boolean), `createdDateTime`, `configuration` (a `ScheduleConfig` of type CronScheduleConfig, DailyScheduleConfig, MonthlyScheduleConfig, or WeeklyScheduleConfig, which says when the schedule fires), and `owner` (whoever most recently created or edited the schedule, which can be a User, ServicePrincipal, ServicePrincipalProfile, Group, or EntireTenant principal).
In the documented response, `configuration` carries `type`, `startDateTime`, `endDateTime` and `localTimeZoneId` plus the members its `type` requires (`interval` for `Cron`; `times` for `Daily`; `times` and `weekdays` for `Weekly`; `times`, `occurrence.occurrenceType` and `recurrence` for `Monthly`), and `owner` is an object with `id`, `displayName` and `type`, none of these always present.
