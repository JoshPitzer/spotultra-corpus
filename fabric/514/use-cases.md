---
plane: Fabric
spotultra_id: "514"
operation_id: BackgroundJobs_Get_Notebook_Job_Instance_(beta)
capability: fabric-jobs/background-jobs/get-notebook-instance
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

## 1. Checking whether a scheduled notebook run finished overnight

A data engineer scheduled a notebook to run overnight and wants to know, first thing in the morning, whether it completed successfully. They have the job instance ID from the schedule and use this operation to see the current status, and if it failed, the reason why.

## 2. Polling a notebook run that was just triggered

An analyst kicked off a notebook run and needs to know when it's done before moving to the next step of their process. They poll this operation for the job instance's status, waiting the number of seconds the `Retry-After` header suggests between checks, until the status turns to Completed or Failed.

## 3. Investigating why a Spark-backed notebook run underperformed

An engineer suspects a notebook run took longer than expected and wants to look at the Spark session details behind it. They retrieve the job instance and, since it ran on Spark compute, examine the returned Livy session and Spark UI links to dig into the run's execution details.
