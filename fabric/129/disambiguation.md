---
plane: Fabric
spotultra_id: "129"
operation_id: WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

## Commonly confused with

### Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

This id changes the workspace's default pool template (PATCH); sibling 128 (get) retrieves the current Airflow settings without changing anything (GET).

Choose Fabric 128 when: only the current default pool template needs to be read, with no change made.
Choose this operation when: the workspace's default Apache Airflow pool template needs to actually change.
