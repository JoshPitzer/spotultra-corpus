---
plane: Fabric
spotultra_id: "610"
operation_id: BackgroundJobs_RunOnDemandSparkJobDefinition
capability: fabric-jobs/background-jobs/run-spark-job-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

## Use this when

- You want to kick off a Spark job definition's run right now, without waiting for its next scheduled trigger.
- You've just published or updated a Spark job definition and want to run it immediately to confirm it works.
- You need to rerun a Spark job definition with different command-line arguments or a different main executable for this run only, without changing the item's saved defaults.
- You want a Spark job to write to a different default lakehouse or use a different Spark environment for a one-off run.
- You're re-triggering a Spark job definition after fixing an upstream data or code issue and want the fix validated as soon as possible.
- You need to run additional library files alongside a Spark job definition's main executable for a single execution.
