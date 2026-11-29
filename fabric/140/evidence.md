---
plane: Fabric
spotultra_id: "140"
operation_id: Environment_Get_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "140"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Gets the Apache Airflow environment for the specified Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true"]["get"].summary`)
Permissions: the caller must have read permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta=true"]["get"].description`)
Response `AirflowEnvironmentStatusResponse` includes `status` (`AirflowEnvironmentStatus`: Initial, Starting, Started, Stopping, Stopped, Upgrading, Failed). "Additional statuses may be added over time." (`definitions["apacheAirflowJob.AirflowEnvironmentStatus"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/environment/get-apache-airflow-job-environment(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment?beta={beta}`.
Sample response: a 200 whose body is an object with the single string member `status`, always present and holding one of the `AirflowEnvironmentStatus` values.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.
