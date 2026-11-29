---
plane: Fabric
spotultra_id: "144"
operation_id: Files_List_Apache_Airflow_Job_Files_(beta)
capability: apache-airflow-job/files/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of files stored in an Apache Airflow job item within a Fabric workspace. The caller identifies the workspace and the Apache Airflow job, and optionally a `rootPath` folder to list; the response is the set of files found in that folder, along with each file's path and size.

Listing is not recursive: only the files directly in the specified folder are returned, not files in subfolders. If no `rootPath` is given, the root directory is used. The `rootPath`, when supplied, must start with `dags/` or `plugins/`.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected. The operation supports pagination for large result sets.

## What it returns or changes

On success the operation returns a 200 OK whose body is a list of file entries, each with a `filePath` and `sizeInBytes`. The response may also include a `continuationToken` and `continuationUri` for retrieving additional pages of results when there are more files than fit in one response. No tenant or item state is changed by this call. The optional `rootPath` parameter narrows the listing to a specific folder, and the optional `continuationToken` parameter retrieves the next page of results.

## Who can call it and at what scope

The caller must have *read* permissions for the specific Apache Airflow job item — the effect is scoped to that one item's files, not tenant-wide. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- This API supports pagination.
- The root path query parameter must start with `dags/` or `plugins/`.
- Listing files is not recursive; only the specified folder is returned.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes include `ItemNotFound` when the requested path is not found and `Forbidden` when the caller lacks permissions.
