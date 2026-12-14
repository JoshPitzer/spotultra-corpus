---
plane: Fabric
spotultra_id: "139"
operation_id: Settings_Update_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/update-settings
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the settings for an Apache Airflow job's environment: the environment variables available to DAGs, the Airflow configuration overrides applied to the environment, and whether triggerers are enabled or disabled. The caller submits the desired settings in the request body, and the environment is updated to match.

Both `environmentVariables` and `airflowConfigurationOverrides` must be supplied, including empty arrays when no values are desired. For these list-valued settings, an update is a full replacement: the caller must submit the complete set of desired values, since existing values are replaced rather than merged. Applying the update can take time, so the operation runs as a long-running operation, accepting the request and updating the environment in the background.

## What it returns or changes

The call changes the Apache Airflow job's environment settings to match the submitted request body: `environmentVariables` and `airflowConfigurationOverrides` (each an array of name/value pairs, fully replacing the existing set), and `triggerers` (Enabled or Disabled — disabling does not delete any environment settings). On acceptance (202), the response includes a `Location` header pointing to the long-running operation's status, an `x-ms-operation-id` for tracking, and a `Retry-After` header.

## Who can call it and at what scope

Effects are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read and write permissions for that specific item. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. When updating environment variables or Airflow configuration overrides, the complete set of desired values must be submitted since existing values are replaced. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded.
