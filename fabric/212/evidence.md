---
plane: Fabric
spotultra_id: "212"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/pipeline-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

## Spec source

`tools/sources/authoring/data-factory/actions/pipeline-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "212"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/pipeline-schedules.json` (spec record)

Updates the specified execute schedule for a data pipeline. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["patch"].summary`)
Required Delegated Scopes: (DataPipeline.Execute.All or Item.Execute.All) and (DataPipeline.ReadWrite.All or Item.ReadWrite.All). (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/update-execute-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}`.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID; `dataPipelineId` (path, required, uuid) — the data pipeline ID; `scheduleId` (path, required, uuid) — the data pipeline schedule ID.
Request body: `configuration` (required) — a ScheduleConfig (CronScheduleConfig, DailyScheduleConfig, WeeklyScheduleConfig, or MonthlyScheduleConfig) containing the time/weekdays of the schedule; `enabled` (required, boolean) — whether the schedule is enabled.
Response 200 OK returns a `DataPipelineExecuteSchedule`, containing `id`, `enabled`, `createdDateTime`, `configuration`, and `owner` (the user identity that created or last modified the schedule).
429 Too Many Requests: the service rate limit was exceeded; a `Retry-After` header indicates how long to wait.
Other status codes: common error codes include InsufficientPrivileges (the caller does not have sufficient permissions to access the item) and ItemNotFound (requested item id not found).
The request body is required: a boolean `enabled` and a `configuration` object with required `type` (`Cron`, `Daily`, `Weekly` or `Monthly`), `startDateTime` and `endDateTime` (date-time strings) and `localTimeZoneId` (string). The chosen `type` adds its own required members: integer `interval` for `Cron`, the `times` array for `Daily`, `times` and `weekdays` for `Weekly`, and `times`, `occurrence.occurrenceType` and integer `recurrence` for `Monthly`.
