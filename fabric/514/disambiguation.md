---
plane: Fabric
spotultra_id: "514"
operation_id: BackgroundJobs_Get_Notebook_Job_Instance_(beta)
capability: fabric-jobs/background-jobs/get-notebook-instance
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances/{jobInstanceId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

This operation reads an existing notebook job instance; sibling Fabric 196 triggers a new on-demand dbt job execution rather than reading anything.

Choose Fabric 196 when: you need to start a dbt job run, not check on one.
Choose this operation when: you already have a notebook job instance ID and want its current status and details.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

This operation retrieves one notebook job instance by ID; sibling Fabric 205 lists data-pipeline execute job run instances, and covers data pipelines rather than notebooks.

Choose Fabric 205 when: you want a list of run instances for a data pipeline, not one notebook run.
Choose this operation when: you already have a single notebook job instance ID and want that one instance's details.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

This operation is a read against an existing notebook job instance; sibling Fabric 206 triggers an on-demand data-pipeline execution and creates a new run rather than reading one.

Choose Fabric 206 when: you need to start a data-pipeline run, not check on a notebook run.
Choose this operation when: you already have a notebook job instance ID and want to see its status.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This operation retrieves a single notebook job run instance by ID; sibling Fabric 207 retrieves a single data-pipeline execute job run instance by ID, so the item type differs — notebook versus data pipeline.

Choose Fabric 207 when: the job instance you're checking on belongs to a data pipeline.
Choose this operation when: the job instance you're checking on belongs to a notebook.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

This operation reads an existing notebook job instance; sibling Fabric 327 triggers an on-demand graph model refresh and creates a new run rather than reading one.

Choose Fabric 327 when: you need to start a graph model refresh, not check on a notebook run.
Choose this operation when: you already have a notebook job instance ID and want its status.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

This operation reads an existing notebook job instance; sibling Fabric 416 triggers an on-demand materialized-lake-view refresh and creates a new run rather than reading one.

Choose Fabric 416 when: you need to start a materialized-lake-view refresh, not check on a notebook run.
Choose this operation when: you already have a notebook job instance ID and want its status.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

This operation reads an existing notebook job instance; sibling Fabric 420 triggers an on-demand lakehouse table-maintenance job and creates a new run rather than reading one.

Choose Fabric 420 when: you need to start a lakehouse table-maintenance run, not check on a notebook run.
Choose this operation when: you already have a notebook job instance ID and want its status.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

This operation reads an existing notebook job instance; sibling Fabric 610 triggers an on-demand Spark job definition run and creates a new run rather than reading one.

Choose Fabric 610 when: you need to start a Spark job definition run, not check on a notebook run.
Choose this operation when: you already have a notebook job instance ID and want its status.
