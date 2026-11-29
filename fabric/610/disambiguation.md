---
plane: Fabric
spotultra_id: "610"
operation_id: BackgroundJobs_RunOnDemandSparkJobDefinition
capability: fabric-jobs/background-jobs/run-spark-job-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

This operation runs a Spark job definition; the sibling runs a dbt job — different item type, different execution engine.

Choose Fabric 196 when: the item to run on demand is a dbt job, not a Spark job definition.
Choose this operation when: the item to run on demand is a Spark job definition.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

This operation starts a new Spark job definition run; the sibling only lists existing data-pipeline execute job run instances and starts nothing.

Choose Fabric 205 when: you want to see the run history of a data pipeline's execute jobs, not start a new Spark run.
Choose this operation when: you want to start a new Spark job definition run right now.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

This operation runs a Spark job definition; the sibling runs a data-pipeline execute job — different item type.

Choose Fabric 206 when: the item to run on demand is a data pipeline, not a Spark job definition.
Choose this operation when: the item to run on demand is a Spark job definition.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This operation starts a new Spark job definition run; the sibling only retrieves the status of one existing data-pipeline execute job run instance and starts nothing.

Choose Fabric 207 when: you want the status or result of one specific data-pipeline job run you already have the ID for, not to start a Spark run.
Choose this operation when: you want to start a new Spark job definition run right now.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

This operation runs a Spark job definition; the sibling refreshes a graph model — different item type and purpose.

Choose Fabric 327 when: the item to run on demand is a graph model refresh, not a Spark job definition.
Choose this operation when: the item to run on demand is a Spark job definition.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

This operation runs a Spark job definition; the sibling refreshes a lakehouse's materialized lake views — different item type and purpose.

Choose Fabric 416 when: you want to refresh materialized lake views in a lakehouse, not run a Spark job definition.
Choose this operation when: the item to run on demand is a Spark job definition.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

This operation runs a Spark job definition; the sibling runs a lakehouse table-maintenance job (optimize, vacuum, or purge deletion vectors on a specific table) — different item type and purpose.

Choose Fabric 420 when: you want to maintain a lakehouse table (optimize, vacuum, or purge deletion vectors), not run a Spark job definition.
Choose this operation when: the item to run on demand is a Spark job definition.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

This operation starts a new Spark job definition run; the sibling only retrieves the status of one existing notebook job run instance, in preview, and starts nothing.

Choose Fabric 514 when: you want the status or result of one specific notebook job run you already have the ID for, not to start a Spark run.
Choose this operation when: you want to start a new Spark job definition run right now.
