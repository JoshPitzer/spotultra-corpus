---
plane: Fabric
spotultra_id: "370"
operation_id: JobScheduler_RunOnDemandItemJob
capability: fabric-jobs/item-jobs/run
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 370 — JobScheduler_RunOnDemandItemJob

## 1. Retrying a job immediately after fixing an issue

After correcting a data source problem that caused an item's scheduled job to fail, an engineer doesn't want to wait for the next scheduled run to confirm the fix. Triggering an on-demand run starts the job immediately, with the run's status confirming whether the fix worked.

## 2. Running a job with custom parameters for a one-off need

A data analyst needs an item's job to run just once with different input values than its normal scheduled configuration, such as targeting a specific table or threshold. Triggering an on-demand run with the desired `parameters` executes that job with those specific inputs, without altering the item's regular schedule.

## 3. Kicking off a job as a step in an automated workflow

An orchestration tool coordinating several Fabric items needs to trigger one item's job as soon as an upstream dependency finishes, rather than waiting for a fixed schedule. Triggering an on-demand run of that item's job starts it immediately as part of the workflow.
