---
plane: Fabric
spotultra_id: "141"
operation_id: Files_Delete_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

## Operation

DELETE `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific file from an Apache Airflow job item in a Fabric workspace. The caller identifies the workspace, the Apache Airflow job, and the exact file path to remove, and the file is deleted from that job's `dags/` or `plugins/` folder.

The operation removes a single, named file — it does not delete the Apache Airflow job item itself, does not delete a folder of files, and does not accept a partial or wildcard path. The `filePath` must point at one file that already exists within the job's `dags/` or `plugins/` tree.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

On success the operation returns a 200 OK with no response body; the file is removed from the Apache Airflow job's storage. There are no optional parameters beyond the required `beta=true` flag — the only variable input is which file path to delete.

## Who can call it and at what scope

The caller must have *read and write* permissions for the specific Apache Airflow job item — the effect is scoped to that one item's files, not tenant-wide. The required delegated scope is `Item.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- The file must be located within the `dags/` or `plugins/` folders.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes include `ItemNotFound` when the requested file does not exist and `Forbidden` when the caller lacks permissions.
