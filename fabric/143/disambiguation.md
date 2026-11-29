---
plane: Fabric
spotultra_id: "143"
operation_id: Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

## Commonly confused with

### Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

Writing content is the opposite of removing it: this operation uploads content to create or overwrite a file, while the sibling deletes an existing file by path.

Choose Fabric 141 when: the goal is to permanently remove one Apache Airflow job file.
Choose this operation when: the goal is to add a new file or replace the content of an existing one.

### Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

Writing is not the same as reading: this operation sends content to be stored, while the sibling only returns a file's existing content without changing it.

Choose Fabric 142 when: the goal is only to read the current content of a file, not change it.
Choose this operation when: the goal is to upload a new file or replace the content of an existing Apache Airflow job file.

### Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

Uploading one file's content is different from seeing what files exist: this operation creates or overwrites a single named file, while the sibling returns metadata for every file in a folder without writing anything.

Choose Fabric 144 when: the goal is to see what files exist in an Apache Airflow job's `dags/` or `plugins/` folder.
Choose this operation when: the target file path and its new content are already known and ready to upload.
