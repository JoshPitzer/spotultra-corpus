---
plane: Fabric
spotultra_id: "515"
operation_id: BackgroundJobs_RunOnDemandNotebook
capability: notebook/run/run
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 515 — BackgroundJobs_RunOnDemandNotebook

## Use this when

- You want a specific notebook to start running right now, without waiting for its next scheduled time.
- You're kicking off a notebook run from an external orchestrator, CI/CD pipeline, or automation script using a service principal or managed identity.
- You need to test a notebook with a one-off set of input parameter values without editing the notebook itself.
- You need to force a particular compute engine (Spark, Jupyter, or Data Warehouse) and its sizing (cores, memory, executors, instance pool) for this single run, overriding what the notebook would otherwise use.
- You want to attach a specific lakehouse or environment to a run, or mount extra storage paths, just for this execution.
- You plan to track the run afterward by polling the job instance resource returned in the response, rather than needing the notebook's output immediately.
