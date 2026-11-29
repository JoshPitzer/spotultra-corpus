---
plane: Fabric
spotultra_id: "514"
operation_id: BackgroundJobs_Get_Notebook_Job_Instance_(beta)
capability: fabric-jobs/background-jobs/get-notebook-instance
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

## Use this when

- You want to check whether a specific notebook run has finished, failed, or is still in progress.
- You already have the ID of a notebook job instance (from triggering the run, from a schedule, or from a pipeline) and need its current status.
- You want to see how long a notebook run took, using its start and end time.
- You need to find out why a notebook run failed and want the failure details attached to that run.
- You want the exit value a notebook set when it finished, to feed downstream logic.
- You want to see which compute engine — Spark, Jupyter, or Data Warehouse — executed a particular notebook run, and the engine-specific details such as the Spark UI link, Livy session, or Jupyter session ID.
- You're polling a notebook run you started and were given a `Retry-After` interval to wait between status checks.
