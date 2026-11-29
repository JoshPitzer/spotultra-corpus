---
plane: Fabric
spotultra_id: "124"
operation_id: PoolManagement_Delete_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` — the operation located by `"x-spotultra-spotultra-id": "124"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/pool-templates.json` (spec record)

"Delete an Apache Airflow pool template." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].description`)
"Deleting the default pool template will reset the workspace back to the starter pool." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].description`)
"The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].description`)
"Common error codes: UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/pool-management/delete-airflow-pool-template(beta)

Supported Microsoft Entra identities: users, service principals and managed identities.
Success response: `200 OK`, returned when the request completes.
