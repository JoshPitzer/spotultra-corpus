---
plane: Fabric
spotultra_id: "610"
operation_id: BackgroundJobs_RunOnDemandSparkJobDefinition
capability: fabric-jobs/background-jobs/run-spark-job-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

## 1. Validate a Spark job definition right after publishing it

A data engineer has just created or updated a Spark job definition in a workspace and wants to confirm it runs cleanly before trusting its schedule. Triggering an on-demand run starts the job immediately, without waiting for the next scheduled trigger, so the engineer can confirm success or catch failures right away.

## 2. Rerun a failed Spark job with corrected arguments

A scheduled Spark job definition failed because of bad command-line arguments or a stale library file. Rather than waiting for the next scheduled run, the caller triggers an on-demand run with corrected `commandLineArguments` or updated `additionalLibraryUris` in the request body, applied only to this run.

## 3. Point a one-off Spark run at a different lakehouse or environment

An analyst wants to test a Spark job definition against a staging lakehouse or a different Spark environment before it processes production data. Supplying `defaultLakehouseId` and `environmentId` in the request body overrides the item's saved defaults for this one run, leaving the item's own configuration untouched.
