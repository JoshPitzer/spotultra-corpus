---
plane: Fabric
spotultra_id: "129"
operation_id: WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

## Use this when

- A workspace's default Apache Airflow pool template needs to change to a different one.
- New Airflow jobs in a workspace need to start using a different pool template by default, without editing every individual job.
- A workspace admin needs to standardize Airflow job resource configuration by setting a single default pool template for the whole workspace.
- A previously set default pool template needs to be replaced after the original template is retired or renamed.
