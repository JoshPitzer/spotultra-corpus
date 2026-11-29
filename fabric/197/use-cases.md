---
plane: Fabric
spotultra_id: "197"
operation_id: BackgroundJobs_ScheduleDataBuildToolJob
capability: data-factory/data-build-tool-job/create-schedule
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

## 1. Running nightly data transformations

A team wants their dbt job to refresh all downstream models every night after source data loads finish. They call this operation with a Daily schedule configuration specifying the desired time and time zone, so the job runs automatically each night.

## 2. Refreshing data on a fixed interval

An analytics team wants their dbt job to re-run every few hours throughout the business day. They use a Cron configuration with an interval in minutes to set up that recurring cadence.

## 3. Adding a weekly schedule to an existing dbt job

A DataBuildToolJob already runs daily, but the team also wants a heavier weekly rebuild on Sundays. They call this operation again for the same job with a Weekly configuration, adding a second schedule (within the 20-schedule limit).
