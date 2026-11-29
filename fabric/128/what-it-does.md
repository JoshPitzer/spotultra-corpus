---
plane: Fabric
spotultra_id: "128"
operation_id: WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the Apache Airflow workspace settings for a given workspace. Currently the only documented setting is the workspace's default pool template — the pool template that new Apache Airflow jobs in the workspace use unless a job specifies a different one. The `beta` query parameter must be explicitly set to `true` on every call, since this API is part of a Beta release.

## What it returns or changes

Nothing is changed. The response is an `AirflowWorkspaceSettings` object with a single documented field, `defaultPoolTemplateId`, the ID of the pool template currently set as the workspace's default for Apache Airflow jobs.

## Who can call it and at what scope

The caller must hold at least a viewer role on the workspace. Results are scoped to the single workspace named in the `workspaceId` path parameter, not tenant-wide. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
