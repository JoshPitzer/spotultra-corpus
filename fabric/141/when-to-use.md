---
plane: Fabric
spotultra_id: "141"
operation_id: Files_Delete_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

## Use this when

- A DAG file in an Apache Airflow job is obsolete or was uploaded by mistake, and it needs to be removed from the job.
- A plugin file under `plugins/` is no longer needed by the Apache Airflow job and should be cleaned up.
- A previous file upload needs to be undone because the file was uploaded to the wrong path.
- Housekeeping requires clearing out a specific script or configuration file from an Apache Airflow job before re-uploading a corrected version.
- A file containing sensitive or incorrect content was placed in an Apache Airflow job's `dags/` or `plugins/` folder and must be deleted immediately.
