---
plane: Fabric
spotultra_id: "416"
operation_id: BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews
capability: fabric-jobs/background-jobs/run-lakehouse-refresh-mlv
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

Sibling 196 (run-dbt-execute) triggers an on-demand dbt job execution, not a materialized lake view refresh.

Choose Fabric 196 when: the goal is to run a dbt job on demand.
Choose this operation when: the goal is to refresh a lakehouse's materialized lake view lineage on demand.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

Sibling 205 (list-pipeline-instances) lists data-pipeline execute job run instances with a GET; it does not start any job.

Choose Fabric 205 when: the goal is to list the execute job run instances of a data pipeline.
Choose this operation when: the goal is to start a new materialized lake view refresh job.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

Sibling 206 (run-pipeline-execute) triggers an on-demand data-pipeline execution, not a materialized lake view refresh.

Choose Fabric 206 when: the goal is to run a data pipeline on demand.
Choose this operation when: the goal is to refresh a lakehouse's materialized lake view lineage on demand.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

Sibling 207 (get-pipeline-instance) retrieves a single data-pipeline execute job run instance by id with a GET; it does not start any job.

Choose Fabric 207 when: the goal is to check the status of one data-pipeline execute job run instance.
Choose this operation when: the goal is to start a new materialized lake view refresh job.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

Sibling 327 (run-graph-refresh) triggers an on-demand graph model refresh, a different item type from a lakehouse's materialized lake views.

Choose Fabric 327 when: the goal is to refresh a graph model on demand.
Choose this operation when: the goal is to refresh a lakehouse's materialized lake view lineage on demand.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

Sibling 420 (run-lakehouse-table-maintenance) triggers an on-demand lakehouse table-maintenance job (optimize, vacuum, or purge deletion vectors on a specific table), not a materialized lake view refresh.

Choose Fabric 420 when: the goal is to run table maintenance (such as optimize or vacuum) on a specific lakehouse table.
Choose this operation when: the goal is to refresh a lakehouse's materialized lake view lineage on demand.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

Sibling 514 (get-notebook-instance) retrieves a single notebook job run instance by id with a GET, a preview operation on a different item type; it does not start any job.

Choose Fabric 514 when: the goal is to check the status of one notebook job run instance.
Choose this operation when: the goal is to start a new materialized lake view refresh job.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

Sibling 610 (run-spark-job-definition) triggers an on-demand Spark job definition run, a different item type from a lakehouse's materialized lake views.

Choose Fabric 610 when: the goal is to run a Spark job definition on demand.
Choose this operation when: the goal is to refresh a lakehouse's materialized lake view lineage on demand.
