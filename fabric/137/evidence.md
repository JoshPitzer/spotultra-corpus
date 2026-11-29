---
plane: Fabric
spotultra_id: "137"
operation_id: Environment_Start_Apache_Airflow_Job_Environment_(beta)
capability: apache-airflow-job/environment/start
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "137"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Starts an Apache Airflow job environment. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true"]["post"].summary`)
Supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true"]["post"].description`)
Permissions: the caller must have read and write permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true"]["post"].description`)
Responses: 200 OK on completion; 202 Accepted ("Starting the environment is in progress" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta=true"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/environment/start-apache-airflow-job-environment(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/start?beta={beta}`.
Sample 202 response: no body, only the `Location` header (the operation URL, `https://api.fabric.microsoft.com/v1/operations/{operationId}`), the `x-ms-operation-id` header carrying that operation id, and the `Retry-After` header (integer seconds), the long-running-operation shape the contract records for the 202 variant.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.
