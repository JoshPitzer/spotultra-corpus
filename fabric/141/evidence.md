---
plane: Fabric
spotultra_id: "141"
operation_id: Files_Delete_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 141 — Files_Delete_Apache_Airflow_Job_File_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/files.json` — the operation located by `"x-spotultra-spotultra-id": "141"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/files.json` (spec record)

"Deletes the specified Apache Airflow job file." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].description`)
"The caller must have *read and write* permissions for the Apache Airflow job." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].description`)
"Required Delegated Scopes: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].description`)
"Files must be located within the `dags/` or `plugins/` folders." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].description`)
"Set the `beta` query parameter to `true` to call this API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].description`)
"Common error codes: ItemNotFound - The requested file was not found. Forbidden - The caller doesn't have permissions to call the API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/files/delete-apache-airflow-job-file(beta)

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Responses: `200` confirms that the file was deleted.
