---
plane: Fabric
spotultra_id: "126"
operation_id: PoolManagement_List_Airflow_Pool_Templates_(beta)
capability: apache-airflow-job/pool-templates/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` — the operation located by `"x-spotultra-spotultra-id": "126"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` (spec record)

"List Apache Airflow pool templates." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].description`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].description`)
"The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].description`)
"Common error codes: UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/pool-management/list-airflow-pool-templates(beta)

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
URI parameters: `continuationToken` is an optional query value that carries the paging token for fetching the following page.
A successful call returns `200` with an `AirflowPoolTemplates` body.
`AirflowPoolTemplates` has `continuationToken`, `continuationUri` and `value`, an `AirflowPoolTemplate[]` array holding the Apache Airflow pool templates.
Each `AirflowPoolTemplate` carries `apacheAirflowJobVersion` (string), `computeScalability` (`ComputeScalability`), `id` (string, uuid), `name` (string), `nodeSize` (`NodeSize`) and `shutdownPolicy` (`ShutdownPolicy`).
