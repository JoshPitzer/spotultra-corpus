---
plane: Fabric
spotultra_id: "197"
operation_id: BackgroundJobs_ScheduleDataBuildToolJob
capability: data-factory/data-build-tool-job/create-schedule
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

## Spec source

`tools/sources/authoring/data-factory/actions/data-build-tool-job.json` — the operation located by `"x-spotultra-spotultra-id": "197"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/data-build-tool-job.json` (spec record)

Create a new execute schedule for a DataBuildToolJob. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"]["post"].summary`)
DataBuildToolJob item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"]["post"].description`)
Permissions: "The caller must have a *member* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"]["post"].description`)
Required Delegated Scopes: Item.Execute.All and Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"]["post"].description`)
Limitations: "A DataBuildToolJob can create maximum 20 schedules." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/background-jobs/schedule-data-build-tool-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules.
URI parameters: dataBuildToolJobId (path, required, uuid); workspaceId (path, required, uuid).
Request body: `configuration` (required, `ScheduleConfig`, one of `CronScheduleConfig`, `DailyScheduleConfig`, `WeeklyScheduleConfig` or `MonthlyScheduleConfig`) defines when the schedule fires; `enabled` (required, boolean) switches the schedule on when `true` and off when `false`.
Schedule configuration types include Cron (interval in minutes, 1–5270400), Daily (list of time slots), Weekly (weekdays plus time slots), and Monthly (day-of-month or ordinal-weekday occurrence, recurrence interval, time slots); all include startDateTime, endDateTime, and localTimeZoneId.
Responses: 201 Created returns a DataBuildToolJobExecuteSchedule object (id, enabled, createdDateTime, configuration, owner) and a `Location` header with the URL of the newly created schedule.
429 response returns a Retry-After header.
Other status codes: InsufficientPrivileges - The caller does not have sufficient permissions to access the item; ItemNotFound - Requested item id not found; ScheduleExceedsLimit - The number of created schedules for the item exceeds the limit.

## Upstream change

The spec copy was brought to `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+owner.groupDetails.groupType]`
- `response.variants[201].members[+owner.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+owner.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+owner.userDetails.userPrincipalName]`
- `response.variants[201].discriminators[+owner.type]`
