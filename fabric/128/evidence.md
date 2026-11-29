---
plane: Fabric
spotultra_id: "128"
operation_id: WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/workspace-settings.json` — the operation located by `"x-spotultra-spotultra-id": "128"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/workspace-settings.json` (spec record)

"Get Apache Airflow workspace settings." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].description`)
Permissions: "The caller must have viewer or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].description`)
"When calling this API, callers must specify true as the value for the query parameter beta." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `beta` (query, required, boolean) — "This required parameter must be set to true to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].parameters[1].description`)
Responses: 200 OK returns an `AirflowWorkspaceSettings` object; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return "UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["get"].responses.default.description`)
`AirflowWorkspaceSettings` fields: `defaultPoolTemplateId` (uuid) — "The default pool template ID for the workspace." (`definitions["apacheAirflowJob.AirflowWorkspaceSettings"].properties.defaultPoolTemplateId.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/workspace-settings/get-airflow-workspace-settings(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta={beta}`.
Example response: a 200 object whose only member is `defaultPoolTemplateId`, a uuid-format string the contract marks as optional.
