---
plane: Fabric
spotultra_id: "134"
operation_id: Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)
capability: apache-airflow-job/environment/deploy-requirements
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "134"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Deploys requirements for an Apache Airflow job environment. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].summary`)
Supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].description`)
Permissions: the caller must have read and write permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].description`)
"You can deploy requirements by either including the `filePath` query parameter pointing to an existing requirements file, or by providing the requirements file content directly in the request body." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].description`)
"When calling this API, the Apache Airflow job must be in 'Started' state." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta=true"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/requirements/deploy-apache-airflow-job-requirements(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/deployRequirements?beta={beta}`, optionally with `&filePath={filePath}`.
Request body media type `text/plain`; body field `requirementsContentRequest` is the requirements file content (UTF-8 encoded text), required if `filePath` is not provided.
Responses: 200 OK on completion; 202 Accepted with `Location`, `x-ms-operation-id`, and `Retry-After` headers when the environment will be updated in the background.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.
