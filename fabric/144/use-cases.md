---
plane: Fabric
spotultra_id: "144"
operation_id: Files_List_Apache_Airflow_Job_Files_(beta)
capability: apache-airflow-job/files/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

## 1. Taking inventory of DAGs

A team lead wants a quick list of all the DAG files currently deployed to an Apache Airflow job before planning a cleanup. Listing the `dags/` folder returns every file's path and size.

## 2. Confirming an upload landed

After uploading a new plugin file, an engineer wants to confirm it actually shows up in the job's storage. Listing the `plugins/` folder shows whether the expected file path and size are present.

## 3. Checking storage before a change

Before deleting or replacing files, someone wants to see exactly which files exist and how large they are, so nothing is overwritten by mistake. Listing the job's files provides that inventory first.
