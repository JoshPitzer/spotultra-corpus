---
plane: Fabric
spotultra_id: "125"
operation_id: PoolManagement_Get_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` — the operation located by `"x-spotultra-spotultra-id": "125"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` (spec record)

"Get an Apache Airflow pool template." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["get"].description`)
"The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["get"].description`)
"Common error codes: UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["get"].responses.default.description`)
`minNodeCount`: "The minimum node count. The minimum value is always 5." (`definitions["apacheAirflowJob.ComputeScalability"].properties.minNodeCount.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/pool-management/get-airflow-pool-template(beta)

Supported Microsoft Entra identities: user, service principal and managed identity.
A successful call returns 200 OK with an `AirflowPoolTemplate` body.
`AirflowPoolTemplate` fields: `apacheAirflowJobVersion` (string), `computeScalability` (`ComputeScalability`), `id` (string, uuid), `name` (string), `nodeSize` (`NodeSize`), `shutdownPolicy` (`ShutdownPolicy`).
`ComputeScalability` fields: `maxNodeCount` (integer, at least 5) and `minNodeCount` (integer, at least 5; the spec's note on it is quoted above).
`NodeSize` values: `Small` or `Large`.
`ShutdownPolicy` values: `AlwaysOn` or `OneHourInactivity`.
