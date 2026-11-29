---
plane: Fabric
spotultra_id: "141"
operation_id: Files_Delete_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

## Commonly confused with

### Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

Reading a file's contents is a separate operation from removing it: this operation deletes by file path, while the sibling retrieves a single file's contents by path without changing anything.

Choose Fabric 142 when: the goal is to read or download the contents of one Apache Airflow job file.
Choose this operation when: the goal is to permanently remove one Apache Airflow job file.

### Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

Writing or replacing a file's content is the opposite of removing it: this operation deletes an existing file, while the sibling uploads content to create a new file or overwrite an existing one at that path.

Choose Fabric 143 when: the goal is to upload a new file or replace the content of an existing Apache Airflow job file.
Choose this operation when: the goal is to remove a file entirely, not replace its content.

### Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

Enumerating files is a read across a folder, not an action on one file: this operation deletes a single named file, while the sibling returns the set of files present in a folder without deleting anything.

Choose Fabric 144 when: the goal is to see what files exist in an Apache Airflow job's `dags/` or `plugins/` folder.
Choose this operation when: the specific file to remove is already known by its exact path.
