---
plane: Fabric
spotultra_id: "143"
operation_id: Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

## Use this when

- A new DAG script needs to be added to an Apache Airflow job so a workflow starts running.
- An existing DAG file needs its content replaced with an updated version.
- A plugin file needs to be uploaded into an Apache Airflow job's `plugins/` folder.
- A corrected version of a file needs to overwrite the previous, mistaken content at the same path.
- A binary asset such as a packaged plugin needs to be pushed into an Apache Airflow job.
- Deploying updated pipeline code to an Apache Airflow job by writing the changed file directly.
