---
plane: Fabric
spotultra_id: "205"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: fabric-jobs/background-jobs/list-pipeline-instances
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 205 — BackgroundJobs_ListExecuteJobInstances

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

This id lists data-pipeline execute job run instances (GET); Fabric 196 triggers an on-demand dbt job execution (POST).

Choose Fabric 196 when: the goal is to start a dbt job run right now.
Choose this operation when: the goal is to see the run history of a data pipeline's execute jobs.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

This id lists data-pipeline execute job run instances (GET); Fabric 206 triggers an on-demand data-pipeline execution (POST).

Choose Fabric 206 when: the goal is to start a data pipeline run right now.
Choose this operation when: the goal is to see the list of a data pipeline's past and in-progress execute job runs.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This id lists data-pipeline execute job run instances (GET); Fabric 207 retrieves a single data-pipeline execute job run instance by id (GET).

Choose Fabric 207 when: the identity of one specific job instance is already known and only its details are needed.
Choose this operation when: the full set of a data pipeline's execute job instances is needed, not just one.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

This id lists data-pipeline execute job run instances (GET); Fabric 327 triggers an on-demand graph model refresh (POST).

Choose Fabric 327 when: the goal is to start a graph model refresh right now.
Choose this operation when: the goal is to see a data pipeline's execute job run history.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

This id lists data-pipeline execute job run instances (GET); Fabric 416 triggers an on-demand materialized-lake-view refresh (POST).

Choose Fabric 416 when: the goal is to start a materialized-lake-view refresh right now.
Choose this operation when: the goal is to see a data pipeline's execute job run history.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

This id lists data-pipeline execute job run instances (GET); Fabric 420 triggers an on-demand lakehouse table-maintenance job (POST).

Choose Fabric 420 when: the goal is to start a lakehouse table-maintenance job right now.
Choose this operation when: the goal is to see a data pipeline's execute job run history.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

This id lists data-pipeline execute job run instances (GET); Fabric 514 retrieves a single notebook job run instance by id, preview (GET).

Choose Fabric 514 when: the run being checked is a notebook job, not a data pipeline job.
Choose this operation when: the run history being checked belongs to a data pipeline.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

This id lists data-pipeline execute job run instances (GET); Fabric 610 triggers an on-demand Spark job definition run (POST).

Choose Fabric 610 when: the goal is to start a Spark job definition run right now.
Choose this operation when: the goal is to see a data pipeline's execute job run history.
