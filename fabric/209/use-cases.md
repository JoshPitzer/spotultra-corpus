---
plane: Fabric
spotultra_id: "209"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/pipeline-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 209 — BackgroundJobs_ScheduleExecute

## 1. Automating a daily refresh

A data pipeline currently needs to be run manually every morning to pick up new data. Creating an execute schedule with a Daily configuration and a fixed start time turns that manual step into an automated one that runs on its own.

## 2. Setting up a recurring interval for near-real-time updates

A team wants a data pipeline to re-run every 30 minutes throughout the day rather than once a day. Creating an execute schedule with a Cron-style interval configuration establishes that recurring cadence without anyone triggering each run.

## 3. Adding a weekly schedule tied to specific business days

A data pipeline only needs to run on certain weekdays, such as Monday and Thursday evenings, to align with a downstream reporting cycle. Creating an execute schedule with a Weekly configuration naming those weekdays and times sets up that exact cadence.
