---
plane: Fabric
spotultra_id: "210"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/pipeline-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one execute schedule that is attached to a specific data pipeline. The schedule is identified by its own schedule ID, and it is looked up in the context of a specific workspace and data pipeline, so the three path values together pin down exactly one schedule to remove.

An execute schedule is the trigger configuration (cron interval, daily, weekly, or monthly recurrence) that causes a data pipeline's jobs to run automatically. Deleting the schedule removes that trigger; it does not delete the data pipeline itself or any jobs the schedule already triggered in the past. Once deleted, the pipeline no longer runs automatically on that schedule.

The call takes no request body — the schedule to remove is identified entirely by the path parameters. On success the API returns a 200 status with no response content.

## What it returns or changes

There is no response body. A successful call changes tenant state: the named execute schedule is removed from the data pipeline, so future automatic runs tied to that schedule stop occurring. No other schedules on the same pipeline are affected, and historical job run records are not deleted.

## Who can call it and at what scope

Results are caller-scoped to a single data pipeline within a single workspace, identified by the `workspaceId`, `dataPipelineId`, and `scheduleId` path parameters — this is not a tenant-wide operation. The caller needs the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header indicating how many seconds to wait before retrying. Calls can fail with InsufficientPrivileges if the caller lacks permission on the item, or ItemNotFound if the schedule ID does not exist. No pagination applies, since this operation acts on a single item. No preview/beta flag or plan restriction is stated.
