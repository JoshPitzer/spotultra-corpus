---
plane: Fabric
spotultra_id: "136"
operation_id: Settings_Get_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/get-settings
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads back the configured settings for an Apache Airflow job's environment: the environment variables available to DAGs, any Airflow configuration overrides applied to the environment, and whether triggerers are currently enabled or disabled for it.

It is a read-only inspection of these settings — calling it does not change anything about the environment. It is the way to see the current values before deciding whether a change is needed, or to confirm that a prior change to settings actually took effect.

## What it returns or changes

The response includes `environmentVariables` and `airflowConfigurationOverrides`, each an array of name/value pairs configured for the environment, and `triggerers`, which reports whether triggerers are Enabled or Disabled — when Disabled, triggerers do not run, and disabling them does not delete any environment settings. There are no request parameters beyond the required path identifiers and the `beta` query flag.

## Who can call it and at what scope

Results are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read permissions for that specific item. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true`. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded. No other limitations are stated.
