---
plane: Fabric
spotultra_id: "196"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-dbt-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 196 — BackgroundJobs_RunOnDemandExecute

## 1. Kick off a dbt run right after a fix

A data engineer just corrected an upstream table definition and doesn't want to wait for the dbt job's next scheduled run. They trigger the dbt job on demand and use the returned job instance link to confirm the corrected models build cleanly.

## 2. Trigger a dbt run from an external event

A workspace member wants a dbt job to fire the moment a specific upstream event happens, rather than at its next scheduled interval. They call this operation from that external trigger to start the run immediately.

## 3. Manually verify a dbt job outside its schedule

Before signing off on a change, an analytics engineer wants to see the dbt job run end to end one more time without waiting for the nightly schedule. They start an on-demand run and poll the returned job instance until it completes.
