---
plane: Fabric
spotultra_id: "142"
operation_id: Files_Get_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

## Use this when

- The exact content of a specific DAG file in an Apache Airflow job needs to be reviewed or inspected.
- A plugin file's current contents need to be downloaded to check what it does before making a change.
- A file needs to be pulled down locally to verify it was uploaded correctly.
- The current version of a script in `dags/` or `plugins/` needs to be read before editing and re-uploading it.
- Content of one known file needs to be fetched for auditing, backup, or comparison purposes.
