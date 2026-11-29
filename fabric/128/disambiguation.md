---
plane: Fabric
spotultra_id: "128"
operation_id: WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

## Commonly confused with

### Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

This id retrieves the workspace's current Airflow settings and changes nothing (GET); sibling 129 (update) changes the workspace's default pool template (PATCH).

Choose Fabric 129 when: the workspace's default Apache Airflow pool template needs to actually change.
Choose this operation when: only the current Airflow settings need to be read, with no change made.
