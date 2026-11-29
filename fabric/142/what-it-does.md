---
plane: Fabric
spotultra_id: "142"
operation_id: Files_Get_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the content of one specific file from an Apache Airflow job item in a Fabric workspace. The caller identifies the workspace, the Apache Airflow job, and the exact file path, and the file's content is returned in the response.

The operation reads a single, named file — it does not list the files present in a folder and does not accept a partial or wildcard path. The `filePath` must point at one file that already exists within the job's `dags/` or `plugins/` tree.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

On success the operation returns a 200 OK whose body is the file's content in binary (`application/octet-stream`). Text files are returned UTF-8 encoded; binary files are returned as-is. No tenant or item state is changed by this call. There are no optional parameters beyond the required `beta=true` flag.

## Who can call it and at what scope

The caller must have *read* permissions for the specific Apache Airflow job item — the effect is scoped to that one item's files, not tenant-wide. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- Files must be located within the `dags/` or `plugins/` folders.
- The maximum supported file size is 2 MB.
- Text files are returned using UTF-8 encoding; binary files are returned as-is.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes include `ItemNotFound` when the requested file does not exist and `Forbidden` when the caller lacks permissions.
