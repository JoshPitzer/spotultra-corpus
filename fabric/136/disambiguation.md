---
plane: Fabric
spotultra_id: "136"
operation_id: Settings_Get_Apache_Airflow_Job_Settings_(beta)
capability: apache-airflow-job/environment/get-settings
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 136 — Settings_Get_Apache_Airflow_Job_Settings_(beta)

## Commonly confused with

### Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

This retrieves compute sizing and version details rather than environment variables, configuration overrides, or triggerer status.

Choose Fabric 133 when: the goal is to see node size, scalability, or version details.
Choose this operation when: the goal is to see environment variables, configuration overrides, or triggerer status.

### Fabric 134 — Requirements_Deploy_Apache_Airflow_Job_Requirements_(beta)

This installs Python packages by deploying a requirements file rather than reading environment settings.

Choose Fabric 134 when: the goal is to install or update Python packages.
Choose this operation when: the goal is to read the environment's variables, configuration overrides, or triggerer status.

### Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

This lists installed Python libraries rather than environment variables or configuration overrides.

Choose Fabric 135 when: the goal is to see which Python libraries are installed.
Choose this operation when: the goal is to see environment variables, configuration overrides, or triggerer status.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

This starts the environment rather than reading its settings.

Choose Fabric 137 when: the goal is to bring the environment up.
Choose this operation when: the goal is only to read the environment's current settings, regardless of run state.

### Fabric 138 — Environment_Stop_Apache_Airflow_Job_Environment_(beta)

This stops the environment rather than reading its settings.

Choose Fabric 138 when: the goal is to shut down a running environment.
Choose this operation when: the goal is only to read the environment's current settings.

### Fabric 139 — Settings_Update_Apache_Airflow_Job_Settings_(beta)

This changes the environment variables, configuration overrides, or triggerer status rather than only reading them.

Choose Fabric 139 when: the goal is to change one or more of the environment's settings values.
Choose this operation when: the goal is only to read the current settings, not change them.

### Fabric 140 — Environment_Get_Apache_Airflow_Job_Environment_(beta)

This retrieves the environment's overall run status rather than its settings.

Choose Fabric 140 when: the goal is to check whether the environment is starting, started, stopping, stopped, upgrading, or failed.
Choose this operation when: the goal is to see the environment's variables, configuration overrides, or triggerer status.
