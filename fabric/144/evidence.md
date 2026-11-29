---
plane: Fabric
spotultra_id: "144"
operation_id: Files_List_Apache_Airflow_Job_Files_(beta)
capability: apache-airflow-job/files/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 144 — Files_List_Apache_Airflow_Job_Files_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/files.json` — the operation located by `"x-spotultra-spotultra-id": "144"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/files.json` (spec record)

"Returns a list of Apache Airflow job files from the specified Apache Airflow job." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"The caller must have *read* permissions for the Apache Airflow job." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"Root path query parameter must start with `dags/` or `plugins/`." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"Listing files is not recursive; only the specified folder is returned." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"Set the `beta` query parameter to `true` to call this API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].description`)
"Common error codes: ItemNotFound - The requested path was not found. Forbidden - The caller doesn't have permissions to call the API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files?beta=true"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/files/list-apache-airflow-job-files(beta)

Supported Microsoft Entra identities: user, service principal and managed identity.
URI parameters: `rootPath` (query, optional) names the folder to list, and the root directory is listed when it is absent; `continuationToken` (query, optional) fetches the following page of results.
A successful call returns 200 OK with an `ApacheAirflowJobFiles` body.
`ApacheAirflowJobFiles` fields: `continuationToken`, `continuationUri`, and `value` (`ApacheAirflowJobFileMetadata[]`), which holds the Apache Airflow job's files.
`ApacheAirflowJobFileMetadata` fields: `filePath` (string) and `sizeInBytes` (integer, int64), the size of the file in bytes.

## Response contract — directory entries carry no size

A root listing contains the directory entries `dags/` and `plugins/`, which are created with the
item, and Microsoft returns those **without** a `sizeInBytes` member.

`value[].sizeInBytes` is therefore optional in the captured source and derives as
`always_present: false`. `value[].filePath` and every other list-entry field, the collection, and
the server-managed pagination are as captured, and a `sizeInBytes` that is present validates as
the declared integer.
