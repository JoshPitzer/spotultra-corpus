---
plane: Fabric
spotultra_id: "128"
operation_id: WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

## 1. Checking the default pool template before changing it

An admin wants to know what pool template is currently set as the workspace default before deciding whether it needs to change. Getting the workspace's Airflow settings returns the current `defaultPoolTemplateId`.

## 2. Auditing Airflow configuration across workspaces

As part of a configuration review, an admin wants to confirm which pool template each workspace is defaulting Airflow jobs to. Getting a workspace's Airflow settings surfaces that value for review.

## 3. Verifying a prior update took effect

After updating a workspace's default pool template, someone wants to confirm the change was applied. Getting the workspace's Airflow settings returns the currently active value.
