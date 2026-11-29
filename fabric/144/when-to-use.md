---
plane: Fabric
spotultra_id: "144"
operation_id: Files_List_Apache_Airflow_Job_Files_(beta)
capability: apache-airflow-job/files/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

## Use this when

- Someone wants to see what DAG files currently exist in an Apache Airflow job.
- A person needs an inventory of the plugin files installed in an Apache Airflow job.
- Before deleting or updating a file, someone wants to confirm its exact path and size first.
- A person wants to check whether a particular file has already been uploaded to an Apache Airflow job.
- Someone is auditing storage usage and needs the size of each file stored in the job.
- Browsing the contents of a specific folder, such as `dags/` or `plugins/`, within an Apache Airflow job.
