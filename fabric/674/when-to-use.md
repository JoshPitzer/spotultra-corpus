---
plane: Fabric
spotultra_id: "674"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-databuildtooljob-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 674 — BackgroundJobs_GetExecuteJobInstance

## Use this when

- You started a DataBuildToolJob execute run on demand and want to know whether it has finished.
- You have the job instance ID for a DataBuildToolJob run and need its current status, start time, and end time.
- You want to poll a known DataBuildToolJob run until it reaches a terminal status.
- You need the failure reason for one particular DataBuildToolJob run whose ID you already have.
- An automation needs to reconcile the run it triggered, using the job instance resource the trigger's `Location` header pointed at.
