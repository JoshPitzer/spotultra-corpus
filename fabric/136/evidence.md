---
plane: Fabric
spotultra_id: "136"
operation_id: Settings_Get_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/get-settings
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "136"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Returns the environment settings for the specified Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true"]["get"].summary`)
Permissions: the caller must have read permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/settings/get-apache-airflow-job-settings(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta={beta}`.
Response `AirflowEnvironmentSettingsResponse` includes `environmentVariables` (`NameValuePair[]`), `airflowConfigurationOverrides` (`NameValuePair[]`), and `triggerers` (`TriggerersStatus`: Enabled or Disabled). `triggerers` is only a run switch: triggerers execute only while it is `Enabled`, and the environment settings are kept whichever value it holds.
Sample response: a 200 object with `environmentVariables` and `airflowConfigurationOverrides`, each an optional array of objects with string `name` and `value` members, and the optional string `triggerers`.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.
