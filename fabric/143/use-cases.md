---
plane: Fabric
spotultra_id: "143"
operation_id: Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

## 1. Deploying a new DAG

A data engineer has written a new Python DAG and wants it to start running as part of an Apache Airflow job. Uploading the file to the `dags/` folder at the intended path creates it so the job can pick it up.

## 2. Updating pipeline logic

An existing DAG needs a code fix or a schedule change. Uploading the corrected file content to the same path overwrites the previous version in place.

## 3. Installing a plugin

A team wants to extend an Apache Airflow job with a custom plugin package. Uploading the plugin file to the `plugins/` folder makes it available to the job.
