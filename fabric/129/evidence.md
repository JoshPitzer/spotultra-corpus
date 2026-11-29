---
plane: Fabric
spotultra_id: "129"
operation_id: WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/workspace-settings.json` — the operation located by `"x-spotultra-spotultra-id": "129"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/workspace-settings.json` (spec record)

"Update Apache Airflow workspace settings." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].description`)
Permissions: "The caller must have admin workspace role." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].description`)
Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].description`)
"When calling this API, callers must specify true as the value for the query parameter beta." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].description`)
URI parameters: `workspaceId` (path, required, uuid); `beta` (query, required, boolean) — "This required parameter must be set to true to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].parameters[2].description`)
Request body (`UpdateAirflowWorkspaceSettingsRequest`): `defaultPoolTemplateId` (uuid) — "The default pool template ID for the workspace." (`definitions["apacheAirflowJob.AirflowWorkspaceSettings"].properties.defaultPoolTemplateId.description`)
Responses: 200 OK returns the updated `AirflowWorkspaceSettings`; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return "UnknownError - An error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/workspace-settings/update-airflow-workspace-settings(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta={beta}`.
Example: a request setting `defaultPoolTemplateId` returns 200 with that same value reflected in the response.
