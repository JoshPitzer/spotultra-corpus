---
plane: Fabric
spotultra_id: "144"
operation_id: Files_List_Apache_Airflow_Job_Files_(beta)
capability: apache-airflow-job/files/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

## Commonly confused with

### Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

Seeing what files exist is different from acting on one: this operation returns metadata for every file in a folder without changing anything, while the sibling deletes a single named file.

Choose Fabric 141 when: the specific file to remove is already known by its exact path.
Choose this operation when: the goal is to see what files exist in an Apache Airflow job's `dags/` or `plugins/` folder.

### Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

A folder listing is not the same as one file's content: this operation returns only path and size for each file, while the sibling returns the full content of one named file.

Choose Fabric 142 when: the exact file to read is already known by its exact path and its content is needed.
Choose this operation when: the goal is to discover which files exist, without fetching their content.

### Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

Enumerating files is a read across a folder, not a write: this operation only returns existing file metadata, while the sibling uploads content to create or overwrite a single file.

Choose Fabric 143 when: the target file path and its new content are already known and ready to upload.
Choose this operation when: the goal is to see what files exist in an Apache Airflow job's `dags/` or `plugins/` folder.
