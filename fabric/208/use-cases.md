---
plane: Fabric
spotultra_id: "208"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/pipeline-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 208 — BackgroundJobs_ListExecuteSchedules

## 1. Auditing a pipeline's automation before making changes

A data engineer is about to modify a data pipeline and wants to know if anything is scheduled to run it automatically before touching it, so they don't collide with an in-flight or upcoming run. Listing the pipeline's execute schedules shows every configured trigger, whether it's enabled, and when it fires, before any change is made.

## 2. Confirming a pipeline runs on the expected cadence

After a pipeline was set up weeks ago, someone wants to verify it's still running on the cadence that was originally intended rather than assuming the configuration is correct. Listing the pipeline's schedules surfaces the recurrence details — cron interval, or the daily/weekly/monthly timing — directly from the current configuration.

## 3. Finding a schedule's ID to reference it later

Someone needs to disable or update a specific schedule on a data pipeline but only knows which pipeline it belongs to, not the schedule's ID. Listing the pipeline's execute schedules returns every schedule's ID alongside its configuration, letting them identify the right one before acting on it.
