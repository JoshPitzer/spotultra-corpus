---
plane: Fabric
spotultra_id: "207"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-pipeline-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 207 — BackgroundJobs_GetExecuteJobInstance

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

Reading back a single existing data pipeline job run is different from starting a brand-new dbt job run.

Choose Fabric 196 when: you want to trigger a new on-demand dbt job execution.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

Reading back one specific job instance by ID is different from listing every execute job instance recorded for a data pipeline.

Choose Fabric 205 when: you want the full list of a data pipeline's execute job run instances, not just one.
Choose this operation when: you already have a specific job instance ID and want just that one run's details.

### Fabric 206 — BackgroundJobs_RunOnDemandExecute

Reading back a single existing data pipeline job run is different from starting a brand-new data-pipeline execution.

Choose Fabric 206 when: you want to trigger a new on-demand data-pipeline execution.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.

### Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

Reading back a single existing data pipeline job run is different from starting a graph model refresh.

Choose Fabric 327 when: you want to trigger an on-demand graph model refresh.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

Reading back a single existing data pipeline job run is different from starting a materialized-lake-view refresh.

Choose Fabric 416 when: you want to trigger an on-demand materialized-lake-view refresh.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.

### Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

Reading back a single existing data pipeline job run is different from starting a lakehouse table-maintenance job.

Choose Fabric 420 when: you want to trigger an on-demand lakehouse table-maintenance job.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.

### Fabric 514 — BackgroundJobs_Get_Notebook_Job_Instance_(beta)

Both operations retrieve a single job instance by ID, but they read back different item types: this operation reads a data pipeline execute job instance, while the sibling reads a notebook job run instance and is a preview API.

Choose Fabric 514 when: you want the status of a single notebook job run instance, not a data pipeline run.
Choose this operation when: you want the status of a single data pipeline execute job run instance.

### Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

Reading back a single existing data pipeline job run is different from starting a Spark job definition run.

Choose Fabric 610 when: you want to trigger an on-demand Spark job definition run.
Choose this operation when: you want to check the status of one already-triggered data pipeline execute job run.
