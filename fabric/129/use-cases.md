---
plane: Fabric
spotultra_id: "129"
operation_id: WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)
capability: apache-airflow-job/workspace-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 129 — WorkspaceSettings_Update_Airflow_Workspace_Settings_(beta)

## 1. Standardizing compute for new Airflow jobs

A workspace admin wants every new Apache Airflow job created in the workspace to use a specific, approved pool template unless a job author overrides it. Updating the workspace's Airflow settings sets that pool template as the default.

## 2. Migrating off a retired pool template

A pool template that workspace jobs used to default to is being retired, and the workspace needs to point at its replacement. Updating the default pool template ID switches new jobs over to the new template.

## 3. Correcting an initial misconfiguration

A workspace was set up with the wrong default pool template for its Airflow jobs, and an admin wants to fix the default without touching already-created jobs. Updating the workspace's Airflow settings changes the default going forward.
