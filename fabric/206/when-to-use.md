---
plane: Fabric
spotultra_id: "206"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-pipeline-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 206 — BackgroundJobs_RunOnDemandExecute

## Use this when

- You need a Fabric data pipeline to run right now, rather than waiting for its next scheduled trigger.
- You want an external tool, script, or orchestrator to kick off a pipeline run and get back a way to track it.
- You just changed a pipeline's activities and want to trigger a one-off test run without editing its schedule.
- You need to launch a data pipeline as one step inside a larger automated process.
- You want a pipeline to run in response to something happening elsewhere — new data arriving, or another process finishing — instead of on a fixed schedule.
- You want to start a pipeline run and immediately have a link you can poll to see whether it has finished.
