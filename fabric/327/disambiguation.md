---
plane: Fabric
spotultra_id: "327"
operation_id: BackgroundJobs_RunOnDemandRefreshGraph
capability: fabric-jobs/background-jobs/run-graph-refresh
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

Sibling 196 (run-dbt-execute) triggers an on-demand dbt job execution, a different item type entirely from a graph model.

Choose Fabric 196 when: you need to run a dbt project's job on demand.
Choose this operation when: you need to run an on-demand refresh of a graph model.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

Sibling 205 (list-pipeline-instances) is a read that lists data-pipeline execute job run instances; it starts nothing.

Choose Fabric 205 when: you want to see the run history of a data pipeline's execute jobs.
Choose this operation when: you want to start a new graph model refresh job.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

Sibling 206 (run-pipeline-execute) triggers an on-demand data-pipeline execution, not a graph model refresh.

Choose Fabric 206 when: you need to run a data pipeline on demand.
Choose this operation when: you need to run an on-demand refresh of a graph model.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

Sibling 207 (get-pipeline-instance) is a read that retrieves a single data-pipeline execute job run instance by id; it starts nothing.

Choose Fabric 207 when: you want the status or details of one data pipeline execute job run.
Choose this operation when: you want to start a new graph model refresh job.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

Sibling 416 (run-lakehouse-refresh-mlv) triggers an on-demand materialized-lake-view refresh against a lakehouse, not a graph model refresh.

Choose Fabric 416 when: you need to refresh a lakehouse's materialized lake views.
Choose this operation when: you need to refresh a graph model.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

Sibling 420 (run-lakehouse-table-maintenance) triggers an on-demand lakehouse table-maintenance job, an operation on lakehouse tables rather than a graph model.

Choose Fabric 420 when: you need to run maintenance (such as optimize or vacuum) on a lakehouse table.
Choose this operation when: you need to refresh a graph model.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

Sibling 514 (get-notebook-instance) is a read that retrieves a single notebook job run instance by id, in preview; it starts nothing and applies to notebooks, not graph models.

Choose Fabric 514 when: you want the status or details of one notebook job run.
Choose this operation when: you want to start a new graph model refresh job.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

Sibling 610 (run-spark-job-definition) triggers an on-demand Spark job definition run, a different item type from a graph model.

Choose Fabric 610 when: you need to run a Spark job definition on demand.
Choose this operation when: you need to refresh a graph model.
