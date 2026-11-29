---
plane: Fabric
spotultra_id: "141"
operation_id: Files_Delete_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

## 1. Removing a retired DAG

A data engineer decommissions a workflow and wants the DAG file that defined it removed from the Apache Airflow job so it stops appearing and can no longer be scheduled. Deleting the file by its path in `dags/` is the direct way to retire it.

## 2. Cleaning up a mistaken upload

Someone uploaded a plugin file to the wrong Apache Airflow job, or with the wrong content, and wants it gone before it causes confusion. Deleting the file by path removes it cleanly so a corrected version can be uploaded in its place.

## 3. Clearing sensitive content

A file placed under `plugins/` turns out to contain credentials or content that should never have been stored there, and it needs to be removed immediately. Deleting the specific file by path takes it out of the Apache Airflow job's storage.
