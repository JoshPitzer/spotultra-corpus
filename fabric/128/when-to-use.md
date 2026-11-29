---
plane: Fabric
spotultra_id: "128"
operation_id: WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 128 — WorkspaceSettings_Get_Airflow_Workspace_Settings_(beta)

## Use this when

- The workspace's currently configured default Apache Airflow pool template needs to be checked.
- It needs to be confirmed which pool template new Airflow jobs in a workspace will use by default.
- A workspace's Airflow settings need to be reviewed before deciding whether to change the default pool template.
- The current default pool template ID needs to be read so it can be compared against a desired configuration.
