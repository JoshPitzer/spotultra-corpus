---
plane: Fabric
spotultra_id: "210"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/pipeline-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

## 1. Retiring an old nightly refresh

A team retired a data pipeline's nightly refresh in favor of a new process, but the old schedule is still configured and keeps triggering runs. They delete the old schedule by its ID so the pipeline stops firing automatically.

## 2. Cleaning up a duplicate schedule

Someone accidentally created two schedules that both trigger the same pipeline at the same time, wasting compute. They delete the duplicate schedule, leaving only the correct one in place.

## 3. Decommissioning automation before archiving a pipeline

A data pipeline is being retired and archived. Before archiving it, the team removes its execute schedule so it can't fire again while the rest of the decommissioning work is finished.
