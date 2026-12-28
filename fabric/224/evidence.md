---
plane: Fabric
spotultra_id: "224"
operation_id: BackgroundJobs_ScheduleExecute
capability: dataflows/dataflow-jobs/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 224 — BackgroundJobs_ScheduleExecute

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "224"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-jobs.json` (spec record)

Create a new execute schedule for a dataflow. A dataflow can create maximum 20 schedulers. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules"]["post"].description`)
Required Delegated Scopes: Dataflow.Execute.All and Dataflow.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/background-jobs/schedule-execute

Permissions: the caller must have a member or higher workspace role, and access to all connections used by the dataflow.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Request body: `enabled` (boolean, required) and `configuration` (a ScheduleConfig — CronScheduleConfig, DailyScheduleConfig, WeeklyScheduleConfig, or MonthlyScheduleConfig, required), plus an optional `executionData` object holding fixed static data defined by the item job type.
Response: 201 Created returns a DataflowSchedule (id, enabled, createdDateTime, configuration, owner) and a Location header pointing at the new schedule.
429 Too Many Requests is returned when the service rate limit is exceeded, with a Retry-After header indicating the wait in seconds.
Other status codes return common error codes: InsufficientPrivileges (caller lacks sufficient permissions to access the item), ItemNotFound (requested item ID not found), and ScheduleExceedsLimit (the number of created schedules for the item exceeds the limit).
The schedule's `owner` field records the identity — User, Group, ServicePrincipal, ServicePrincipalProfile, or EntireTenant — that created or last modified the schedule.

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+owner.groupDetails.groupType]`
- `response.variants[201].members[+owner.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+owner.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+owner.userDetails.userPrincipalName]`
- `response.variants[201].discriminators[+owner.type]`

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, two schedules were created with `localTimeZoneId` `Central Standard Time`, one with its window written in UTC and one in local time. Only the second ran. The replies gave both back without the `Z`.
