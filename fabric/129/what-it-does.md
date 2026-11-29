---
plane: Fabric
spotultra_id: "129"
operation_id: WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

## Operation

PATCH `/v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the Apache Airflow workspace settings for a given workspace, currently limited to changing the workspace's default pool template — the pool template new Apache Airflow jobs in the workspace use unless a job specifies a different one. The `beta` query parameter must be explicitly set to `true` on every call, since this API is part of a Beta release.

## What it returns or changes

The workspace's `defaultPoolTemplateId` setting is changed to the value supplied in the request body. The response is the updated `AirflowWorkspaceSettings` object reflecting the new default pool template ID.

## Who can call it and at what scope

The caller must hold the admin role on the workspace — a higher bar than the viewer-or-higher role required to read these settings. The effect is scoped to the single workspace named in the `workspaceId` path parameter, not tenant-wide. The required delegated scope is `Workspace.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
