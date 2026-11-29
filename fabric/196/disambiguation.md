---
plane: Fabric
spotultra_id: "196"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-dbt-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 196 — BackgroundJobs_RunOnDemandExecute

## Commonly confused with

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

This operation starts a brand-new dbt job run; Fabric 205 only lists the data-pipeline execute job run instances that already exist, without starting anything new.

Choose Fabric 205 when: you want to see the run history or current status of data-pipeline execute jobs that have already been triggered.
Choose this operation when: you want to start a brand-new dbt job execution run.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

Both operations trigger an on-demand execute run using the same request shape, but they target different item types: this operation runs a dbt (DataBuildToolJob) item, while Fabric 206 runs a data pipeline item.

Choose Fabric 206 when: the item you want to run on demand is a data pipeline.
Choose this operation when: the item you want to run on demand is a dbt job.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This operation starts a new dbt job run; Fabric 207 only retrieves the status of one already-existing data-pipeline execute job run instance by its id.

Choose Fabric 207 when: you already have a data-pipeline job instance id and want its current status or result.
Choose this operation when: you want to kick off a new dbt job run.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

Both trigger an on-demand run, but on different item types: this operation runs a dbt job, while Fabric 327 refreshes a GraphModel item's graph data.

Choose Fabric 327 when: you need to refresh a GraphModel item.
Choose this operation when: you need to run a dbt job.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

This operation runs a dbt job; Fabric 416 instead refreshes materialized lake views in a lakehouse.

Choose Fabric 416 when: you need to refresh a lakehouse's materialized lake views.
Choose this operation when: you need to run a dbt job.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

This operation runs a dbt job; Fabric 420 instead runs a table-maintenance job (such as optimize or vacuum) against a lakehouse table.

Choose Fabric 420 when: you need to perform maintenance on a lakehouse table.
Choose this operation when: you need to run a dbt job.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

This operation starts a new dbt job run; Fabric 514 only retrieves the status of an already-existing notebook job run instance by its id, and is itself a beta capability.

Choose Fabric 514 when: you already have a notebook job instance id and want its current status or result.
Choose this operation when: you want to kick off a new dbt job run.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

This operation runs a dbt job; Fabric 610 instead runs a Spark job definition item.

Choose Fabric 610 when: you need to trigger a Spark job definition run.
Choose this operation when: you need to run a dbt job.
