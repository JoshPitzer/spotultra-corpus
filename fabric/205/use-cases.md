---
plane: Fabric
spotultra_id: "205"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: fabric-jobs/background-jobs/list-pipeline-instances
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 205 — BackgroundJobs_ListExecuteJobInstances

## 1. Auditing a pipeline's reliability

A data engineer has noticed occasional downstream data delays and wants to know how consistently a data pipeline has been completing successfully. Listing the pipeline's execute job instances shows the status, start time, and end time of each recent run, letting the engineer spot a pattern of failures or slow runs without opening each run individually.

## 2. Building a run-history dashboard

A team wants a dashboard panel that shows the last several runs of a critical data pipeline, including whether each run was scheduled or manually triggered and how long it took. Listing the execute job instances for that pipeline provides exactly this run-by-run history, paged as needed.

## 3. Investigating a burst of failures

After a source system outage, someone needs to find every pipeline run that failed during the affected window and read the failure reason recorded for each. Listing the pipeline's execute job instances surfaces the full set of runs, including the ones marked Failed along with their failure details, so the affected runs can be identified for rerun.
