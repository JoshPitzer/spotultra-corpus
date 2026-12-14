---
plane: Fabric
spotultra_id: "127"
operation_id: PoolManagement_Create_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` — the operation located by `"x-spotultra-spotultra-id": "127"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` (spec record)

"Create an Apache Airflow pool template." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["post"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["post"].description`)
"The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["post"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["post"].description`)
"Common error codes: UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true"]["post"].responses.default.description`)
`minNodeCount`: "The minimum node count. The minimum value is always 5." (`definitions["apacheAirflowJob.ComputeScalability"].properties.minNodeCount.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/pool-management/create-airflow-pool-template(beta)

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
Request body members, each required: `apacheAirflowJobVersion` (string giving the Apache Airflow job version, for example `1.0.0`), `computeScalability` (`ComputeScalability`), `name` (string naming the pool template) and `nodeSize` (`NodeSize`).
Responses: a successful create answers 201 Created with the new `AirflowPoolTemplate` and a `Location` header (string).
`ComputeScalability`: `maxNodeCount` and `minNodeCount` are both integers of at least 5; the spec's note on `minNodeCount` is quoted above.

## Maintained success representation

The maintained 201 response does not promise an entity. Reconcile the created template through fabric/126 when the service returns a bodyless success. Identity handovers that required a returned `id` are removed from derived consumer sources.
