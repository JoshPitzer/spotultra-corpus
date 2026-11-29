---
plane: Fabric
spotultra_id: "206"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-pipeline-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 206 — BackgroundJobs_RunOnDemandExecute

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

This operation shares its operation name with sibling 196, but the two run different kinds of items: this one targets a Fabric data pipeline, while sibling 196 targets a dbt job — the item type in the request path, not the operation name, is what tells them apart.

Choose Fabric 196 when: you want to trigger an on-demand run of a dbt job, not a data pipeline.
Choose this operation when: you want to trigger an on-demand run of a Fabric data pipeline.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

This operation starts a brand-new pipeline run; sibling 205 only lists the execute job instances a data pipeline already has, and starts nothing new.

Choose Fabric 205 when: you want to see the past or current run instances of a data pipeline's execute jobs, not start a new one.
Choose this operation when: you want to start a brand-new run of the pipeline.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This operation starts a brand-new pipeline run; sibling 207 retrieves the details of one run instance you already know the ID of, and starts nothing new.

Choose Fabric 207 when: you already have a job instance ID and want its status or details, not to start a new run.
Choose this operation when: you don't have a job instance yet and want to start one.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

This operation triggers a run of a data pipeline; sibling 327 triggers an on-demand refresh of a GraphModel item, a different kind of Fabric item entirely.

Choose Fabric 327 when: the item you want to run is a GraphModel, not a data pipeline.
Choose this operation when: the item you want to run is a data pipeline.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

This operation triggers a run of a data pipeline; sibling 416 triggers an on-demand refresh of materialized lake views on a lakehouse.

Choose Fabric 416 when: you're refreshing materialized lake views on a lakehouse, not running a data pipeline.
Choose this operation when: you're running a data pipeline, not refreshing a lakehouse's materialized views.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

This operation triggers a run of a data pipeline; sibling 420 triggers an on-demand table-maintenance job (optimize/vacuum) on a lakehouse table.

Choose Fabric 420 when: you're running table maintenance on a lakehouse table, not a data pipeline.
Choose this operation when: you're running a data pipeline, not maintaining a lakehouse table.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

This operation starts a brand-new pipeline run; sibling 514 retrieves the details of a single notebook job run instance you already know the ID of, and starts nothing new.

Choose Fabric 514 when: you want the status of an existing notebook job run instance, not to start a pipeline run.
Choose this operation when: you want to start a data pipeline run, not check on a notebook job.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

This operation triggers a run of a data pipeline; sibling 610 triggers an on-demand run of a Spark job definition, a different kind of Fabric item.

Choose Fabric 610 when: the item you want to run is a Spark job definition, not a data pipeline.
Choose this operation when: the item you want to run is a data pipeline.
