---
plane: Fabric
spotultra_id: "420"
operation_id: BackgroundJobs_RunOnDemandTableMaintenance
capability: fabric-jobs/background-jobs/run-lakehouse-table-maintenance
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

Sibling 196 triggers an on-demand dbt job execution against a DataBuildTool job item, not lakehouse table maintenance.

Choose Fabric 196 when: the goal is to run a dbt job's build/test steps on demand.
Choose this operation when: the goal is to compact, optimize, vacuum, or purge deletion vectors on a Lakehouse Delta table.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

Sibling 205 lists data-pipeline execute job run instances (GET) rather than starting any job.

Choose Fabric 205 when: the goal is to see the run history or current status of data-pipeline execute jobs.
Choose this operation when: the goal is to kick off a new table maintenance run on a lakehouse table.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

Sibling 206 triggers an on-demand data-pipeline execution, not lakehouse table maintenance.

Choose Fabric 206 when: the goal is to run a data pipeline's defined activities on demand.
Choose this operation when: the goal is to optimize, vacuum, or purge deletion vectors on a Lakehouse Delta table.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

Sibling 207 retrieves a single data-pipeline execute job run instance by id (GET) rather than starting any job.

Choose Fabric 207 when: the goal is to check the status or result of one specific data-pipeline job run.
Choose this operation when: the goal is to start a table maintenance job on a lakehouse table.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

Sibling 327 triggers an on-demand graph model refresh, not lakehouse table maintenance.

Choose Fabric 327 when: the goal is to refresh a GraphModel item on demand.
Choose this operation when: the goal is to compact, optimize, vacuum, or purge deletion vectors on a Lakehouse Delta table.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

Sibling 416 triggers an on-demand materialized-lake-view refresh on a lakehouse, which recomputes materialized lake view definitions rather than compacting or vacuuming an existing Delta table.

Choose Fabric 416 when: the goal is to refresh materialized lake views defined on a lakehouse.
Choose this operation when: the goal is to run compaction, optimization, vacuum, or deletion-vector purge on a named Delta table.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

Sibling 514 retrieves a single notebook job run instance by id (GET, preview) rather than starting any job.

Choose Fabric 514 when: the goal is to check the status or result of a specific notebook job run.
Choose this operation when: the goal is to start a table maintenance job on a lakehouse table.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

Sibling 610 triggers an on-demand Spark job definition run, not lakehouse table maintenance.

Choose Fabric 610 when: the goal is to run a Spark job definition item on demand.
Choose this operation when: the goal is to compact, optimize, vacuum, or purge deletion vectors on a Lakehouse Delta table.
