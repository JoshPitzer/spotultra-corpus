---
plane: Fabric
spotultra_id: "143"
operation_id: Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

## Operation

PUT `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation uploads a file into an Apache Airflow job item in a Fabric workspace. The caller supplies the workspace, the Apache Airflow job, the target file path, and the file's content in the request body. If no file exists yet at that path, one is created; if a file already exists at that path, its content is overwritten.

Supported content includes binary files, sent as-is, and UTF-8 encoded text files such as Python, YAML, XML, JSON, and SQL. The uploaded file must land within the job's `dags/` or `plugins/` folder.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

On success the operation returns a 200 OK confirming the file was uploaded successfully, with no response body describing the file. The change made is to the Apache Airflow job's stored files: the named file's content now matches what was sent, either newly created or overwritten. There are no optional parameters beyond the required `beta=true` flag and the required file content in the request body.

## Who can call it and at what scope

The caller must have *read and write* permissions for the specific Apache Airflow job item — the effect is scoped to that one item's files, not tenant-wide. The required delegated scope is `Item.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- Files must be located within the `dags/` or `plugins/` folders.
- The maximum supported file size is 2 MB.
- Supported file types include binary files (sent as-is) and UTF-8 encoded text files such as Python, YAML, XML, JSON, and SQL.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes include `Forbidden` when the caller lacks permissions and `InternalServerError` for unexpected failures.
