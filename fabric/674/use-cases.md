---
plane: Fabric
spotultra_id: "674"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-databuildtooljob-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 674 — BackgroundJobs_GetExecuteJobInstance

## 1. Reconciling a just-triggered dbt run

An orchestration starts a DataBuildToolJob execute run and receives a `Location` header addressing that run's job instance. Reading that job instance, honoring the suggested `Retry-After` delay between checks, tells the orchestration when the run reaches a terminal status.

## 2. Reporting the outcome of a nightly transformation

A data team needs to record whether last night's DataBuildToolJob run completed. Reading the recorded job instance ID returns its exact `status`, `startTimeUtc`, and `endTimeUtc` for the report.

## 3. Diagnosing one failed dbt run

An engineer investigating a failed transformation already has that run's job instance ID from a notification. Reading the job instance returns its `failureReason` for that specific run, without searching the item's broader run history.
