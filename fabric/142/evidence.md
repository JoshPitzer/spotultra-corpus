---
plane: Fabric
spotultra_id: "142"
operation_id: Files_Get_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 142 — Files_Get_Apache_Airflow_Job_File_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/files.json` — the operation located by `"x-spotultra-spotultra-id": "142"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/files.json` (spec record)

"Returns the specified Apache Airflow job file." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"The caller must have *read* permissions for the Apache Airflow job." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"Files must be located within the `dags/` or `plugins/` folders." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"The maximum supported file size is 2 MB." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"Text files are returned using UTF-8 encoding; binary files are returned as-is." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"Set the `beta` query parameter to `true` to call this API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].description`)
"Common error codes: ItemNotFound - The requested file was not found. Forbidden - The caller doesn't have permissions to call the API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/files/get-apache-airflow-job-file(beta)

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
A successful call returns 200 OK with a string body holding the file content in binary, with text files encoded as UTF-8; the media type is `application/octet-stream`.

## Response contract — the successful body is binary

A file-content GET returns the raw file, not JSON: Microsoft answers `200` with the file's bytes.
A percent-encoded multi-segment `filePath` is accepted.

The source therefore declares the successful body as a binary file, which compiles to the binary
root that fabric/324 also carries. The variant has no selectable JSON response paths.

Declaring the body binary states what Microsoft sends. Whether a client receives the file's bytes
is a matter for the MCP runtime, not for this contract.
