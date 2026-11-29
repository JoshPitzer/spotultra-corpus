---
plane: Fabric
spotultra_id: "135"
operation_id: Requirements_List_Apache_Airflow_Job_Libraries_(beta)
capability: apache-airflow-job/environment/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "135"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Returns a list of installed libraries for the specified Apache Airflow job environment. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true"]["get"].summary`)
Permissions: the caller must have read permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/requirements/list-apache-airflow-job-libraries(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Supports pagination.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta={beta}`, optionally with `&continuationToken={continuationToken}`.
Response `AirflowLibrariesResponse` includes `value` (array of `AirflowLibrary`), plus optional `continuationToken`/`continuationUri` (removed once there are no more records).
Each `AirflowLibrary` has `name`, `version`, `libraryType` (`LibraryType`: Public or Private), and `source` (`LibrarySource`: PyPI or Internal).
Sample response: a 200 object whose always-present `value` array holds `AirflowLibrary` objects, each with optional string members `name`, `libraryType`, `source`, and `version`.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.
