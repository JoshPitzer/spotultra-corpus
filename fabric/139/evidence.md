---
plane: Fabric
spotultra_id: "139"
operation_id: Settings_Update_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/update-settings
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "139"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Updates the settings for an Apache Airflow job environment. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].summary`)
Supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].description`)
Permissions: the caller must have read and write permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].description`)
"When updating list values (environmentVariables, airflowConfigurationOverrides), users must submit the complete set of desired values; existing values will be replaced." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].description`)
Responses: 200 OK on completion; 202 Accepted ("Request accepted. The environment will be updated in the background." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/settings/update-apache-airflow-job-settings(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta={beta}`.
Request body `AirflowEnvironmentSettingsRequest` includes `environmentVariables` (`NameValuePair[]`), `airflowConfigurationOverrides` (`NameValuePair[]`), and `triggerers` (`TriggerersStatus`: Enabled or Disabled). `triggerers` is only a run switch: triggerers execute only while it is `Enabled`, and the environment settings are kept whichever value is sent.
Sample request body: an object setting all three members, `environmentVariables` and `airflowConfigurationOverrides` as arrays of objects with string `name` and `value`, and `triggerers` as a string (`Enabled` or `Disabled`); the maintained contract requires both `environmentVariables` and `airflowConfigurationOverrides`.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.

## Request contract — the overrides are required, and the call replaces them

The service treats `airflowConfigurationOverrides` as mandatory on every call: a request without
it is refused with `400 BadRequest` — "The required property 'AirflowConfigurationOverrides' is
missing". `body:airflowConfigurationOverrides` is therefore required in the source and the
contract.

The operation is a full replacement, not a patch. The captured Microsoft description states that
"when updating, users must submit the complete set of desired values; existing values will be
replaced", so omitting an override drops it rather than preserving it. The value guidance directs
the caller to read the current environment settings first and resend every value that must survive,
and never to compose an empty replacement to stand in for "leave them as they are".

No other member is required because of this, and nothing is generalized from it to another member
or another operation.

## Maintained eligibility and requirements

The service rejected an update that supplied both settings arrays but omitted `triggerers` with HTTP 400 BadRequest. The maintained request requires all three fields. Both arrays can be empty. The existing triggerer state can be read with fabric/136.
